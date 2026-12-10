import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { LogIn, UserRound, LockKeyhole } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { DemoBadge } from "@/components/DemoBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getTabStorage, restoreSimulatedSession, useSimulatedAuth } from "@/context/SimulatedAuthContext";

export const Route = createFileRoute("/login")({
  ssr: false,
  beforeLoad: ({ context }) => {
    restoreSimulatedSession(context.auth);
    if (context.auth.getSnapshot()) throw redirect({ to: "/", replace: true });
  },
  head: () => ({ meta: [
    { title: "Iniciar sesión · De Moda con Vivi" },
    { name: "description", content: "Inicio de sesión simulado del prototipo educativo De Moda con Vivi." },
    { property: "og:title", content: "Iniciar sesión · De Moda con Vivi" },
    { property: "og:description", content: "Inicio de sesión simulado del prototipo educativo De Moda con Vivi." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: LoginPage,
});

function LoginPage() {
  const { auth } = useSimulatedAuth();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!username.trim() || !password || submitting) return;
    if (!auth.login(username, password, getTabStorage())) {
      setError("Usuario o contraseña incorrectos");
      setPassword("");
      return;
    }
    setSubmitting(true);
    setPassword("");
    await router.invalidate();
    await router.navigate({ to: "/", replace: true });
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-5 py-8">
      <div className="w-full max-w-sm">
        <header className="mb-7 flex flex-col items-center text-center">
          <BrandLogo className="mb-4 h-28 w-28" />
          <h1 className="font-display text-2xl text-brand-violet">De Moda con Vivi</h1>
          <div className="mt-3"><DemoBadge /></div>
        </header>
        <section className="rounded-lg border bg-card p-6 shadow-soft sm:p-7" aria-labelledby="login-title">
          <h2 id="login-title" className="mb-6 text-center text-xl font-semibold">Iniciar sesión</h2>
          <form onSubmit={submit} className="grid gap-5">
            <div className="grid gap-2">
              <Label htmlFor="login-user">Usuario</Label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="login-user" name="username" autoComplete="username" required value={username} onChange={(e) => { setUsername(e.target.value); setError(""); }} className="h-11 pl-10" aria-invalid={!!error} aria-describedby={error ? "login-error" : undefined} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="login-password">Contraseña</Label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="login-password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} className="h-11 pl-10" aria-invalid={!!error} aria-describedby={error ? "login-error" : undefined} />
              </div>
            </div>
            {error && <p id="login-error" role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="h-11 w-full" disabled={!username.trim() || !password || submitting}>
              <LogIn className="size-4" />{submitting ? "Ingresando…" : "Iniciar sesión"}
            </Button>
          </form>
        </section>
        <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">Prototipo educativo · Inicio de sesión simulado<br />Sin seguridad real ni cuentas de usuario.</p>
      </div>
    </main>
  );
}