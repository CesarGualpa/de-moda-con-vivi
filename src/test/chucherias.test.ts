import { describe, expect, it } from "vitest";
import { demoClientes } from "@/data/demo-clientes";
import { demoVentasRopa } from "@/data/demo-ventas-ropa";
import { demoVentasChucherias } from "@/data/demo-ventas-chucherias";
import {
  crearRegistros,
  filtrarVentas,
  fundasCliente,
  validateVenta,
  type VentaInput,
} from "@/lib/ventas-ropa";
import { obtenerResumenCompra } from "@/lib/facturacion";

const ventas = [...demoVentasRopa, ...demoVentasChucherias];
const input: VentaInput = {
  categoria: "CHUCHERÍAS",
  clienteId: "cli-001",
  funda: "101",
  fecha: "2026-12-03",
  articulos: [
    { articulo: "Galletas", precio: 2.5, cantidad: 2 },
    { articulo: "Paletas", precio: 1, cantidad: 3 },
  ],
};

describe("chucherías integradas", () => {
  it("distingue categorías sin alterar los registros de ropa", () => {
    expect(ventas.filter((v) => v.categoria === "ROPA")).toEqual(demoVentasRopa);
    expect(ventas.filter((v) => v.categoria === "CHUCHERÍAS")).toHaveLength(3);
  });
  it("reutiliza una funda de ropa para varios artículos con IDs únicos", () => {
    let id = 0;
    const nuevos = crearRegistros(input, demoClientes, ventas, () => `chuch-nuevo-${++id}`);
    expect(nuevos.map((v) => [v.id, v.categoria, v.clienteId, v.funda, v.fecha, v.ciudad])).toEqual(
      [
        ["chuch-nuevo-1", "CHUCHERÍAS", "cli-001", "101", "2026-12-03", "Guayaquil"],
        ["chuch-nuevo-2", "CHUCHERÍAS", "cli-001", "101", "2026-12-03", "Guayaquil"],
      ],
    );
  });
  it("impide asignar a otro cliente una funda usada por cualquiera de las categorías", () => {
    const nuevas = crearRegistros(
      { ...input, funda: "900" },
      demoClientes,
      ventas,
      () => "chuch-900",
    );
    expect(
      validateVenta({ ...input, clienteId: "cli-002", funda: "101" }, demoClientes, ventas),
    ).toContain("Esta funda ya pertenece a otro cliente (regla provisional).");
    expect(
      validateVenta(
        { ...input, categoria: "ROPA", clienteId: "cli-002", funda: "900" },
        demoClientes,
        [...ventas, ...nuevas],
      ),
    ).toContain("Esta funda ya pertenece a otro cliente (regla provisional).");
    expect(fundasCliente([...ventas, ...nuevas], "cli-001")).toEqual(["101", "105", "900"]);
  });
  it("unifica ambas categorías y calcula un único total desde todos los artículos", () => {
    const resumen = obtenerResumenCompra(ventas, "cli-001", "101");
    expect(resumen.articulos.map((v) => v.id)).toEqual(["ropa-001", "ropa-002", "chuch-001"]);
    expect(resumen.totalGeneral).toBe(58);
    const nuevos = crearRegistros(input, demoClientes, ventas, () => crypto.randomUUID());
    expect(obtenerResumenCompra([...ventas, ...nuevos], "cli-001", "101").totalGeneral).toBe(66);
    expect(obtenerResumenCompra(ventas, "cli-002", "101").articulos).toEqual([]);
  });
  it("valida nombre, precio positivo y cantidad entera positiva también en chucherías", () => {
    const errors = validateVenta(
      { ...input, articulos: [{ articulo: " ", precio: 0, cantidad: 1.5 }] },
      demoClientes,
      ventas,
    );
    expect(errors).toContain("Artículo 1: el nombre es obligatorio.");
    expect(errors).toContain("Artículo 1: el precio debe ser positivo.");
    expect(errors).toContain("Artículo 1: la cantidad debe ser un entero positivo.");
  });
  it("busca por cliente, artículo y funda y filtra por fechas", () => {
    const filtrar = (query: string, articulo = "", desde = "", hasta = "") =>
      filtrarVentas(demoVentasChucherias, demoClientes, { query, articulo, desde, hasta }).map(
        (v) => v.id,
      );
    expect(filtrar("María")).toEqual(["chuch-001"]);
    expect(filtrar("gomitas")).toEqual(["chuch-002"]);
    expect(filtrar("104")).toEqual(["chuch-003"]);
    expect(filtrar("", "Gomitas", "2026-12-01", "2026-12-01")).toEqual(["chuch-002"]);
  });
});
