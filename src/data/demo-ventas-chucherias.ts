import type { VentaRopa } from "@/lib/ventas-ropa";

// Ejemplos ficticios; comparten clientes y fundas con las ventas de ropa.
export const demoVentasChucherias: VentaRopa[] = [
  {
    id: "chuch-001",
    operacionId: "op-chuch-001",
    categoria: "CHUCHERÍAS",
    clienteId: "cli-001",
    nombreCliente: "María Fernanda López",
    ciudad: "Guayaquil",
    fecha: "2026-12-02",
    funda: "101",
    articulo: "Caramelos surtidos",
    precio: 1.5,
    cantidad: 2,
  },
  {
    id: "chuch-002",
    operacionId: "op-chuch-002",
    categoria: "CHUCHERÍAS",
    clienteId: "cli-002",
    nombreCliente: "Daniela Andrade",
    ciudad: "Quito",
    fecha: "2026-12-01",
    funda: "102",
    articulo: "Gomitas",
    precio: 2,
    cantidad: 3,
  },
  {
    id: "chuch-003",
    operacionId: "op-chuch-003",
    categoria: "CHUCHERÍAS",
    clienteId: "cli-004",
    nombreCliente: "Valeria Castro",
    ciudad: "Manta",
    fecha: "2026-11-30",
    funda: "104",
    articulo: "Chocolates",
    precio: 2.5,
    cantidad: 2,
  },
];
