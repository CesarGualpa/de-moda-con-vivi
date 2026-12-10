import type { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getTabStorage, useSimulatedAuth } from "@/context/SimulatedAuthContext";

export function AppShell({ children }: { children: ReactNode }) {
  const { auth } = useSimulatedAuth();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [closing, setClosing] = useState(false);
  async function signOut() {
    setClosing(true);
    await queryClient.cancelQueries();
    queryClient.clear();
    auth.logout(getTabStorage());
    await router.invalidate();
    await router.navigate({ to: "/login", replace: true });
  }
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <div className="contents print:hidden">
          <AppSidebar />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur print:hidden">
            <SidebarTrigger />
            <span className="min-w-0 flex-1 text-sm text-muted-foreground">Prototipo · De Moda con Vivi</span>
            <Button variant="ghost" size="sm" onClick={signOut} disabled={closing} className="shrink-0">
              <LogOut className="size-4" />Cerrar sesión
            </Button>
          </header>
          <main className="flex-1 p-4 sm:p-6 lg:p-8 print:p-0">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
