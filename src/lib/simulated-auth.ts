// Public, fictitious credentials for this educational prototype. Not real security.
export const SIMULATED_SESSION_KEY = "vivi-demo-session";

export function validDemoCredentials(username: string, password: string) {
  return username === "admin" && password === "Vivi2026!";
}

type TabStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function createSimulatedAuth() {
  let authenticated = false;
  let restored = false;
  const listeners = new Set<() => void>();
  const update = (value: boolean) => {
    authenticated = value;
    listeners.forEach((listener) => listener());
  };

  return {
    getSnapshot: () => authenticated,
    getServerSnapshot: () => false,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    restore(storage: TabStorage | null) {
      if (restored) return;
      restored = true;
      try { update(storage?.getItem(SIMULATED_SESSION_KEY) === "true"); }
      catch { update(false); }
    },
    login(username: string, password: string, storage: TabStorage | null) {
      if (!validDemoCredentials(username, password)) return false;
      restored = true;
      try { storage?.setItem(SIMULATED_SESSION_KEY, "true"); }
      catch { /* Storage can be disabled; the in-memory session still works. */ }
      update(true);
      return true;
    },
    logout(storage: TabStorage | null) {
      try { storage?.removeItem(SIMULATED_SESSION_KEY); }
      catch { /* Always clear the in-memory session too. */ }
      update(false);
    },
  };
}

export type SimulatedAuth = ReturnType<typeof createSimulatedAuth>;