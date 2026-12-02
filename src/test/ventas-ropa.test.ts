import { describe, expect, it } from "vitest";
import { demoClientes } from "@/data/demo-clientes";
import { demoVentasRopa } from "@/data/demo-ventas-ropa";
import {
  articulosRopa,
  crearRegistros,
  filtrarVentas,
  fundasCliente,
  subtotalArticulo,
  totalVentas,
  validateVenta,
  type VentaInput,
} from "@/lib/ventas-ropa";

const input: VentaInput = {
  clienteId: "cli-001",
  fecha: "2026-12-02",
  funda: "101",
  articulos: [
    { articulo: "Blusa", precio: 15, cantidad: 2 },
    { articulo: "Pantalón", precio: 25, cantidad: 1 },
  ],
};
const errores = (patch: Partial<VentaInput>) =>
  validateVenta({ ...input, ...patch }, demoClientes, demoVentasRopa);

describe("ventas de ropa", () => {
  it("selecciona un cliente por ID interno y no por cédula", () => {
    expect(errores({ clienteId: "0912345678" })).toContain("Selecciona un cliente existente.");
    expect(errores({ clienteId: "" })).toContain("Selecciona un cliente existente.");
  });
  it("exige funda", () => {
    expect(errores({ funda: "  " })).toContain("El número de funda es obligatorio.");
  });
  it("impide compartir funda entre clientes (provisional)", () => {
    expect(errores({ clienteId: "cli-002", funda: "101" })).toContain(
      "Esta funda ya pertenece a otro cliente (regla provisional).",
    );
  });
  it("permite repetir funda para varios artículos del mismo cliente", () => {
    expect(errores({})).toEqual([]);
  });
  it("permite una funda nueva y lista las fundas del cliente", () => {
    expect(errores({ funda: "106" })).toEqual([]);
    expect(fundasCliente(demoVentasRopa, "cli-001")).toEqual(["101", "105"]);
  });
  it("exige nombre de artículo", () => {
    expect(errores({ articulos: [{ articulo: " ", precio: 15, cantidad: 1 }] })).toContain(
      "Artículo 1: el nombre es obligatorio.",
    );
  });
  it("exige precio positivo", () => {
    for (const precio of [0, -5, NaN, Infinity])
      expect(errores({ articulos: [{ articulo: "Blusa", precio, cantidad: 1 }] })).toContain(
        "Artículo 1: el precio debe ser positivo.",
      );
  });
  it("exige cantidad entera positiva", () => {
    for (const cantidad of [0, -1, 1.5, NaN])
      expect(errores({ articulos: [{ articulo: "Blusa", precio: 15, cantidad }] })).toContain(
        "Artículo 1: la cantidad debe ser un entero positivo.",
      );
  });
  it("calcula subtotales por precio × cantidad y total desde los artículos", () => {
    expect(subtotalArticulo({ articulo: "Blusa", precio: 15, cantidad: 2 })).toBe(30);
    expect(totalVentas(input.articulos)).toBe(55);
    expect(subtotalArticulo({ articulo: "Otro", precio: 0.1, cantidad: 3 })).toBe(0.3);
    expect(totalVentas(demoVentasRopa)).toBe(205.5);
  });
  it("asocia fecha a cada registro con IDs únicos independientes de funda", () => {
    let id = 0;
    const rows = crearRegistros(input, demoClientes, demoVentasRopa, () => `registro-${++id}`);
    expect(rows.map((r) => r.id)).toEqual(["registro-1", "registro-2"]);
    expect(rows.map((r) => r.funda)).toEqual(["101", "101"]);
    expect(rows.map((r) => r.fecha)).toEqual(["2026-12-02", "2026-12-02"]);
    expect(rows.map((r) => r.ciudad)).toEqual(["Guayaquil", "Guayaquil"]);
    expect(rows.map((r) => r.clienteId)).toEqual(["cli-001", "cli-001"]);
  });
  it("rechaza una operación completa si un artículo es inválido", () => {
    expect(() =>
      crearRegistros(
        { ...input, articulos: [...input.articulos, { articulo: "", precio: 0, cantidad: 0 }] },
        demoClientes,
        demoVentasRopa,
        () => "id",
      ),
    ).toThrow();
    expect(errores({ articulos: [] })).toContain("Agrega al menos un artículo.");
  });
  it("exige una fecha válida", () => {
    for (const fecha of ["", "2026-02-30"])
      expect(errores({ fecha })).toContain("Introduce una fecha válida.");
  });
  it("ofrece las siete categorías solicitadas", () => {
    expect(articulosRopa).toEqual([
      "Blusa",
      "Vestido",
      "Pantalón",
      "Short",
      "Buzo",
      "Chaqueta",
      "Otro",
    ]);
  });
  it("busca por cliente, artículo y funda y combina filtros", () => {
    const filter = (query: string, articulo = "", desde = "", hasta = "") =>
      filtrarVentas(demoVentasRopa, demoClientes, { query, articulo, desde, hasta });
    expect(filter("María").map((v) => v.id)).toEqual(["ropa-001", "ropa-002", "ropa-006"]);
    expect(filter("vestido").map((v) => v.id)).toEqual(["ropa-003"]);
    expect(filter("101").map((v) => v.id)).toEqual(["ropa-001", "ropa-002"]);
    expect(filter("", "Blusa", "2026-12-02", "2026-12-02").map((v) => v.id)).toEqual(["ropa-001"]);
  });
});
