import { describe, expect, it } from "vitest";
import { demoCostosPacas } from "@/data/demo-costos-pacas";
import { demoVentasChucherias } from "@/data/demo-ventas-chucherias";
import { demoVentasRopa } from "@/data/demo-ventas-ropa";
import {
  calcularGanancias,
  crearCostoPaca,
  periodosDisponibles,
  totalCostosPacas,
  validateCostoPaca,
} from "@/lib/ganancias";

const input = { fecha: "2026-12-03", descripcion: "Paca de chaquetas", monto: 40 };

describe("ganancias provisionales", () => {
  it("suma una sola vez cada registro de ropa, aunque repita funda", () => {
    const resumen = calcularGanancias(
      [...demoVentasRopa, ...demoVentasChucherias],
      demoCostosPacas,
    );
    expect(resumen.ventasRopa).toHaveLength(6);
    expect(resumen.ventaTotalRopa).toBe(205.5);
  });

  it("excluye las chucherías de la fórmula de ganancias de ropa", () => {
    const soloRopa = calcularGanancias(demoVentasRopa, demoCostosPacas);
    const conChucherias = calcularGanancias(
      [...demoVentasRopa, ...demoVentasChucherias],
      demoCostosPacas,
    );
    expect(conChucherias.ventaTotalRopa).toBe(soloRopa.ventaTotalRopa);
  });

  it("calcula costo total y ganancia desde los datos", () => {
    expect(totalCostosPacas(demoCostosPacas)).toBe(145);
    expect(calcularGanancias(demoVentasRopa, demoCostosPacas).gananciaEstimada).toBe(60.5);
  });

  it("usa el mismo período para ventas y costos y admite ganancia negativa", () => {
    const diciembre = calcularGanancias(demoVentasRopa, demoCostosPacas, "2026-12");
    expect(diciembre.ventaTotalRopa).toBe(131.5);
    expect(diciembre.costoTotalPacas).toBe(65);
    expect(diciembre.gananciaEstimada).toBe(66.5);
    const noviembre = calcularGanancias(demoVentasRopa, demoCostosPacas, "2026-11");
    expect(noviembre.ventaTotalRopa).toBe(74);
    expect(noviembre.costoTotalPacas).toBe(80);
    expect(noviembre.gananciaEstimada).toBe(-6);
  });

  it("actualiza la ganancia al agregar un costo o una venta de ropa", () => {
    const costo = crearCostoPaca(input, () => "paca-nueva");
    expect(calcularGanancias(demoVentasRopa, [...demoCostosPacas, costo]).gananciaEstimada).toBe(
      20.5,
    );
    const primeraVenta = demoVentasRopa[0];
    if (!primeraVenta) throw new Error("Falta la venta de ejemplo");
    const venta = { ...primeraVenta, id: "ropa-nueva", precio: 10, cantidad: 1 };
    expect(calcularGanancias([...demoVentasRopa, venta], demoCostosPacas).gananciaEstimada).toBe(
      70.5,
    );
  });

  it("exige fecha y descripción válidas", () => {
    expect(validateCostoPaca({ ...input, fecha: "2026-02-30" })).toContain(
      "Introduce una fecha válida.",
    );
    expect(validateCostoPaca({ ...input, descripcion: " " })).toContain(
      "La descripción del costo es obligatoria.",
    );
  });

  it("exige un monto numérico positivo", () => {
    for (const monto of [0, -5, NaN, Infinity]) {
      expect(validateCostoPaca({ ...input, monto })).toContain(
        "El monto del costo debe ser un número positivo.",
      );
    }
    expect(validateCostoPaca(input)).toEqual([]);
  });

  it("ofrece los períodos de ventas de ropa y costos sin duplicarlos", () => {
    expect(periodosDisponibles(demoVentasRopa, demoCostosPacas)).toEqual(["2026-12", "2026-11"]);
  });
});
