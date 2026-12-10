import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { createClientOnlyFn } from "@tanstack/react-start";
import type { SimulatedAuth } from "@/lib/simulated-auth";

export const getTabStorage = createClientOnlyFn(() => {
  try { return window.sessionStorage; }
  catch { return null; }
});

export const restoreSimulatedSession = createClientOnlyFn((auth: SimulatedAuth) => {
  auth.restore(getTabStorage());
});

const SimulatedAuthContext = createContext<SimulatedAuth | null>(null);

export function SimulatedAuthProvider({ auth, children }: { auth: SimulatedAuth; children: ReactNode }) {
  useEffect(() => { restoreSimulatedSession(auth); }, [auth]);
  return <SimulatedAuthContext.Provider value={auth}>{children}</SimulatedAuthContext.Provider>;
}

export function useSimulatedAuth() {
  const auth = useContext(SimulatedAuthContext);
  if (!auth) throw new Error("useSimulatedAuth requiere SimulatedAuthProvider");
  const isAuthenticated = useSyncExternalStore(auth.subscribe, auth.getSnapshot, auth.getServerSnapshot);
  return { auth, isAuthenticated };
}