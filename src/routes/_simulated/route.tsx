import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { restoreSimulatedSession } from "@/context/SimulatedAuthContext";

// UI-only demonstration gate; it does not secure data or server endpoints.
export const Route = createFileRoute("/_simulated")({
  ssr: false,
  beforeLoad: ({ context }) => {
    restoreSimulatedSession(context.auth);
    if (!context.auth.getSnapshot()) throw redirect({ to: "/login", replace: true });
  },
  component: () => <AppShell><Outlet /></AppShell>,
});