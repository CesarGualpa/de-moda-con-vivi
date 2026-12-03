import { calcularGanancias, type CostoPaca } from "@/lib/ganancias";
import { contarOperaciones, totalVentas, type VentaRopa } from "@/lib/ventas-ropa";

const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

export function resumenDashboard(ventas: VentaRopa[], costos: CostoPaca[], periodo: string) {
  const delMes = ventas.filter((v) => v.fecha.slice(0, 7) === periodo);
  return {
    ventasMes: contarOperaciones(delMes),
    ingresosMes: totalVentas(delMes),
    gananciaRopa: calcularGanancias(ventas, costos, periodo).gananciaEstimada,
  };
}

/** Últimos `n` meses terminando en `periodo` (YYYY-MM), con totales por categoría. */
export function ventasMensuales(ventas: VentaRopa[], periodo: string, n = 6) {
  const y = Number(periodo.slice(0, 4));
  const m = Number(periodo.slice(5, 7));
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.UTC(y, m - 1 - (n - 1 - i), 1));
    const clave = d.toISOString().slice(0, 7);
    const mes = ventas.filter((v) => v.fecha.slice(0, 7) === clave);
    return {
      clave,
      mes: `${MESES[d.getUTCMonth()]} ${String(d.getUTCFullYear()).slice(2)}`,
      ropa: totalVentas(mes.filter((v) => v.categoria === "ROPA")),
      chucherias: totalVentas(mes.filter((v) => v.categoria === "CHUCHERÍAS")),
    };
  });
}

export function nombrePeriodo(periodo: string) {
  const y = Number(periodo.slice(0, 4));
  const m = Number(periodo.slice(5, 7));
  const texto = new Intl.DateTimeFormat("es-EC", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, 1)),
  );
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
