import { totalVentas, type VentaRopa } from "@/lib/ventas-ropa";

export type ResumenCompra = {
  articulos: VentaRopa[];
  totalGeneral: number;
};

// Deriva el resumen del estado compartido; no crea una fuente de ventas independiente.
export function obtenerResumenCompra(
  ventas: VentaRopa[],
  clienteId: string,
  funda: string,
): ResumenCompra {
  const articulos = ventas.filter(
    (venta) => venta.clienteId === clienteId && venta.funda === funda,
  );
  return { articulos, totalGeneral: totalVentas(articulos) };
}
