import { describe, expect, it } from "vitest";
import { demoVentasRopa } from "@/data/demo-ventas-ropa";
import { obtenerResumenCompra } from "@/lib/facturacion";

describe("resumen de compra", () => {
  it("incluye todos los registros repetidos de una funda del cliente", () => {
    const resumen = obtenerResumenCompra(demoVentasRopa, "cli-001", "101");
    expect(resumen.articulos.map((venta) => venta.id)).toEqual(["ropa-001", "ropa-002"]);
  });

  it("calcula un único total general desde los subtotales", () => {
    expect(obtenerResumenCompra(demoVentasRopa, "cli-001", "101").totalGeneral).toBe(55);
    expect(obtenerResumenCompra(demoVentasRopa, "cli-004", "104").totalGeneral).toBe(36);
  });

  it("no mezcla la misma funda con otro cliente", () => {
    const resumen = obtenerResumenCompra(demoVentasRopa, "cli-002", "101");
    expect(resumen.articulos).toEqual([]);
    expect(resumen.totalGeneral).toBe(0);
  });

  it("refleja artículos agregados posteriormente a una funda existente", () => {
    const primeraVenta = demoVentasRopa[0];
    if (!primeraVenta) throw new Error("Falta la venta de ejemplo");
    const ventas = [
      ...demoVentasRopa,
      {
        ...primeraVenta,
        id: "ropa-nueva",
        articulo: "Otro",
        precio: 4.5,
        cantidad: 2,
      },
    ];
    expect(obtenerResumenCompra(ventas, "cli-001", "101").totalGeneral).toBe(64);
  });
});
