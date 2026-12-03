import { describe, expect, it } from "vitest";
import { demoClientes } from "@/data/demo-clientes";
import { demoCostosPacas } from "@/data/demo-costos-pacas";
import { demoVentasChucherias } from "@/data/demo-ventas-chucherias";
import { demoVentasRopa } from "@/data/demo-ventas-ropa";
import { calcularGanancias } from "@/lib/ganancias";
import { resumenDashboard, ventasMensuales } from "@/lib/dashboard";
import { crearRegistros, totalVentas } from "@/lib/ventas-ropa";

const ventas = [...demoVentasRopa, ...demoVentasChucherias];

describe("dashboard", () => {
  it("cuenta varios artículos guardados juntos como una sola operación", () => {
    let n = 0;
    const nuevos = crearRegistros(
      { clienteId: "cli-001", funda: "101", fecha: "2026-10-05", articulos: [
        { articulo: "Blusa", precio: 10, cantidad: 1 },
        { articulo: "Short", precio: 5, cantidad: 2 },
      ] },
      demoClientes, ventas, () => `x-${++n}`,
    );
    expect(resumenDashboard([...nuevos, ...ventas], [], "2026-10").ventasMes).toBe(1);
  });

  it("no agrupa dos operaciones de la misma funda", () => {
    const base = { clienteId: "cli-001", funda: "101", fecha: "2026-10-05", articulos: [{ articulo: "Blusa", precio: 10, cantidad: 1 }] };
    const a = crearRegistros(base, demoClientes, ventas, () => crypto.randomUUID());
    const b = crearRegistros(base, demoClientes, [...a, ...ventas], () => crypto.randomUUID());
    expect(resumenDashboard([...a, ...b], [], "2026-10").ventasMes).toBe(2);
  });

  it("ingresos suman ropa y chucherías del mes; ganancia igual al módulo Ganancias", () => {
    const r = resumenDashboard(ventas, demoCostosPacas, "2026-12");
    expect(r.ingresosMes).toBe(totalVentas(ventas.filter((v) => v.fecha.startsWith("2026-12"))));
    expect(r.gananciaRopa).toBe(calcularGanancias(ventas, demoCostosPacas, "2026-12").gananciaEstimada);
  });

  it("mes sin datos devuelve ceros", () => {
    expect(resumenDashboard(ventas, demoCostosPacas, "2025-01")).toEqual({ ventasMes: 0, ingresosMes: 0, gananciaRopa: 0 });
    expect(ventasMensuales(ventas, "2025-01").every((m) => m.ropa === 0 && m.chucherias === 0)).toBe(true);
  });
});
