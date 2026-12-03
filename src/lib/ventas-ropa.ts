import type { Cliente } from "@/lib/clientes";

export const articulosRopa = [
  "Blusa",
  "Vestido",
  "Pantalón",
  "Short",
  "Buzo",
  "Chaqueta",
  "Otro",
] as const;
export type ArticuloInput = { articulo: string; precio: number; cantidad: number };
export type CategoriaVenta = "ROPA" | "CHUCHERÍAS";
export type VentaRopa = ArticuloInput & {
  categoria: CategoriaVenta;
  id: string;
  /** Agrupa los artículos guardados juntos; no es el número de funda. */
  operacionId: string;
  clienteId: string;
  nombreCliente: string;
  ciudad: string;
  funda: string;
  fecha: string;
};
export type VentaInput = {
  categoria?: CategoriaVenta;
  clienteId: string;
  funda: string;
  fecha: string;
  articulos: ArticuloInput[];
};

export const subtotalArticulo = ({ precio, cantidad }: ArticuloInput) =>
  Math.round(precio * cantidad * 100) / 100;
export const totalVentas = (ventas: ArticuloInput[]) =>
  Math.round(ventas.reduce((sum, venta) => sum + subtotalArticulo(venta), 0) * 100) / 100;

export function fundasCliente(ventas: VentaRopa[], clienteId: string): string[] {
  return [...new Set(ventas.filter((v) => v.clienteId === clienteId).map((v) => v.funda))];
}

export function validateVenta(
  input: VentaInput,
  clientes: Cliente[],
  ventas: VentaRopa[],
): string[] {
  const errors: string[] = [];
  if (!clientes.some((c) => c.id === input.clienteId && c.nombre.trim()))
    errors.push("Selecciona un cliente existente.");
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(input.fecha) ||
    !Number.isFinite(Date.parse(input.fecha)) ||
    new Date(input.fecha).toISOString().slice(0, 10) !== input.fecha
  )
    errors.push("Introduce una fecha válida.");
  if (!input.funda.trim()) errors.push("El número de funda es obligatorio.");
  else if (ventas.some((v) => v.funda === input.funda.trim() && v.clienteId !== input.clienteId))
    errors.push("Esta funda ya pertenece a otro cliente (regla provisional).");
  if (!input.articulos.length) errors.push("Agrega al menos un artículo.");
  input.articulos.forEach((a, index) => {
    const prefix = `Artículo ${index + 1}: `;
    if (!a.articulo.trim()) errors.push(prefix + "el nombre es obligatorio.");
    if (!Number.isFinite(a.precio) || a.precio <= 0)
      errors.push(prefix + "el precio debe ser positivo.");
    if (!Number.isSafeInteger(a.cantidad) || a.cantidad <= 0)
      errors.push(prefix + "la cantidad debe ser un entero positivo.");
    if (!Number.isFinite(a.precio * a.cantidad))
      errors.push(prefix + "el subtotal excede el valor permitido.");
  });
  return errors;
}

export function crearRegistros(
  input: VentaInput,
  clientes: Cliente[],
  ventas: VentaRopa[],
  newId: () => string,
): VentaRopa[] {
  const errors = validateVenta(input, clientes, ventas);
  if (errors.length) throw new Error(errors.join(" "));
  const cliente = clientes.find((c) => c.id === input.clienteId);
  if (!cliente) throw new Error("El cliente ya no está disponible.");
  const registros = input.articulos.map((a) => ({ id: newId(), articulo: a }));
  const operacionId = newId();
  return registros.map(({ id, articulo: a }) => ({
    id,
    operacionId,
    categoria: input.categoria ?? "ROPA",
    clienteId: cliente.id,
    nombreCliente: cliente.nombre,
    ciudad: cliente.ciudad,
    fecha: input.fecha,
    funda: input.funda.trim(),
    articulo: a.articulo.trim(),
    precio: a.precio,
    cantidad: a.cantidad,
  }));
}

export function filtrarVentas(
  ventas: VentaRopa[],
  clientes: Cliente[],
  filtros: { query: string; articulo: string; desde: string; hasta: string },
): VentaRopa[] {
  const q = filtros.query.trim().toLocaleLowerCase("es");
  return ventas.filter((v) => {
    const nombre = clientes.find((c) => c.id === v.clienteId)?.nombre ?? v.nombreCliente;
    return (
      (!q || [nombre, v.articulo, v.funda].some((s) => s.toLocaleLowerCase("es").includes(q))) &&
      (!filtros.articulo ||
        (filtros.articulo === "Otro" && v.categoria === "ROPA"
          ? !articulosRopa.slice(0, -1).some((a) => a === v.articulo)
          : v.articulo === filtros.articulo)) &&
      (!filtros.desde || v.fecha >= filtros.desde) &&
      (!filtros.hasta || v.fecha <= filtros.hasta)
    );
  });
}

/** Cuenta operaciones de venta (artículos guardados juntos), nunca fundas. */
export const contarOperaciones = (ventas: VentaRopa[]) =>
  new Set(ventas.map((v) => v.operacionId)).size;
