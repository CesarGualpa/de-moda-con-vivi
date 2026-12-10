import { beforeEach, describe, expect, it } from "vitest";
import { createSimulatedAuth, SIMULATED_SESSION_KEY, validDemoCredentials } from "@/lib/simulated-auth";
import { createRouter } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { routeTree } from "@/routeTree.gen";

beforeEach(() => sessionStorage.clear());

describe("Inicio de sesión simulado", () => {
  it("acepta únicamente admin y Vivi2026!", () => {
    expect(validDemoCredentials("admin", "Vivi2026!")).toBe(true);
    expect(validDemoCredentials("Admin", "Vivi2026!")).toBe(false);
    expect(validDemoCredentials("admin", "incorrecta")).toBe(false);
  });

  it("rechaza campos vacíos sin crear una sesión", () => {
    const auth = createSimulatedAuth();
    expect(auth.login("", "Vivi2026!", sessionStorage)).toBe(false);
    expect(auth.login("admin", "", sessionStorage)).toBe(false);
    expect(auth.getSnapshot()).toBe(false);
    expect(sessionStorage.length).toBe(0);
  });

  it("recuerda solo el estado booleano, nunca las credenciales", () => {
    const auth = createSimulatedAuth();
    expect(auth.login("admin", "Vivi2026!", sessionStorage)).toBe(true);
    expect(auth.getSnapshot()).toBe(true);
    expect(sessionStorage.length).toBe(1);
    expect(sessionStorage.getItem(SIMULATED_SESSION_KEY)).toBe("true");
  });

  it("restaura la sesión al recargar en la misma pestaña", () => {
    createSimulatedAuth().login("admin", "Vivi2026!", sessionStorage);
    const reloaded = createSimulatedAuth();
    reloaded.restore(sessionStorage);
    expect(reloaded.getSnapshot()).toBe(true);
  });

  it("sin estado guardado inicia sin sesión", () => {
    const auth = createSimulatedAuth();
    auth.restore(sessionStorage);
    expect(auth.getSnapshot()).toBe(false);
  });

  it("cerrar sesión borra el estado de memoria y de la pestaña", () => {
    const auth = createSimulatedAuth();
    auth.login("admin", "Vivi2026!", sessionStorage);
    auth.logout(sessionStorage);
    expect(auth.getSnapshot()).toBe(false);
    expect(sessionStorage.getItem(SIMULATED_SESSION_KEY)).toBeNull();
    const reloaded = createSimulatedAuth();
    reloaded.restore(sessionStorage);
    expect(reloaded.getSnapshot()).toBe(false);
  });

  it("notifica al estado React al iniciar y cerrar sesión", () => {
    const auth = createSimulatedAuth();
    const changes: boolean[] = [];
    const unsubscribe = auth.subscribe(() => changes.push(auth.getSnapshot()));
    auth.login("admin", "Vivi2026!", null);
    auth.logout(null);
    unsubscribe();
    expect(changes).toEqual([true, false]);
  });

  it.each(["/", "/clientes", "/ventas-ropa", "/chucherias", "/facturacion", "/ganancias"])(
    "%s conserva su URL bajo la misma ruta protegida", (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient(), auth: createSimulatedAuth() } });
      const matches = router.matchRoutes(path);
      expect(matches.map((match) => match.routeId)).toContain("/_simulated");
      expect(matches.at(-1)?.pathname).toBe(path);
    },
  );

  it("login es público y no pertenece a la ruta protegida", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient(), auth: createSimulatedAuth() } });
    expect(router.matchRoutes("/login").map((match) => match.routeId)).toEqual(["__root__", "/login"]);
  });
});