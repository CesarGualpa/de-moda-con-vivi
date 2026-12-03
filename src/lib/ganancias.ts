import { totalVentas, type VentaRopa } from "@/lib/ventas-ropa";

export type CostoPacaInput = {
  fecha: string;
  descripcion: string;
  monto: number;
};

export type CostoPaca = CostoPacaInput & { id: string };

export type ResumenGanancias = {
  ventaTotalRopa: number;
  costoTotalPacas: number;
  gananciaEstimada: number;
  ventasRopa: VentaRopa[];
  costos: CostoPaca[];
};

const redondear = (valor: number) => Math.round(valor * 100) / 100;
const enPeriodo = (fecha: string, periodo: string) =>
  periodo === "todos" || fecha.slice(0, 7) === periodo;

export function totalCostosPacas(costos: CostoPacaInput[]): number {
  return redondear(costos.reduce((total, costo) => total + costo.monto, 0));
}

export function calcularGanancias(
  ventas: VentaRopa[],
  costos: CostoPaca[],
  periodo = "todos",
): ResumenGanancias {
  const ventasRopa = ventas.filter(
    (venta) => venta.categoria === "ROPA" && enPeriodo(venta.fecha, periodo),
  );
  const costosFiltrados = costos.filter((costo) => enPeriodo(costo.fecha, periodo));
  const ventaTotalRopa = totalVentas(ventasRopa);
  const costoTotalPacas = totalCostosPacas(costosFiltrados);
  return {
    ventaTotalRopa,
    costoTotalPacas,
    gananciaEstimada: redondear(ventaTotalRopa - costoTotalPacas),
    ventasRopa,
    costos: costosFiltrados,
  };
}

export function periodosDisponibles(ventas: VentaRopa[], costos: CostoPaca[]): string[] {
  const fechas = [
    ...ventas.filter((venta) => venta.categoria === "ROPA").map((venta) => venta.fecha),
    ...costos.map((costo) => costo.fecha),
  ];
  return [...new Set(fechas.map((fecha) => fecha.slice(0, 7)))].sort().reverse();
}

export function validateCostoPaca(input: CostoPacaInput): string[] {
  const errors: string[] = [];
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(input.fecha) ||
    !Number.isFinite(Date.parse(input.fecha)) ||
    new Date(input.fecha).toISOString().slice(0, 10) !== input.fecha
  ) {
    errors.push("Introduce una fecha válida.");
  }
  if (!input.descripcion.trim()) errors.push("La descripción del costo es obligatoria.");
  if (!Number.isFinite(input.monto) || input.monto <= 0) {
    errors.push("El monto del costo debe ser un número positivo.");
  }
  return errors;
}

export function crearCostoPaca(input: CostoPacaInput, newId: () => string): CostoPaca {
  const errors = validateCostoPaca(input);
  if (errors.length) throw new Error(errors.join(" "));
  return {
    id: newId(),
    fecha: input.fecha,
    descripcion: input.descripcion.trim(),
    monto: input.monto,
  };
}
