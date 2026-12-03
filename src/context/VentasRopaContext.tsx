import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { useClientes } from "@/context/ClientesContext";
import { demoVentasChucherias } from "@/data/demo-ventas-chucherias";
import { demoVentasRopa } from "@/data/demo-ventas-ropa";
import { crearRegistros, type VentaInput, type VentaRopa } from "@/lib/ventas-ropa";

type Ctx = { ventas: VentaRopa[]; addVenta: (input: VentaInput) => number };
const VentasRopaContext = createContext<Ctx | null>(null);

export function VentasRopaProvider({ children }: { children: ReactNode }) {
  const { clientes } = useClientes();
  const [ventas, setVentas] = useState([...demoVentasRopa, ...demoVentasChucherias]);
  const current = useRef(ventas);
  const addVenta = (input: VentaInput) => {
    const nuevos = crearRegistros(input, clientes, current.current, () => crypto.randomUUID());
    current.current = [...nuevos, ...current.current];
    setVentas(current.current);
    return nuevos.length;
  };
  return (
    <VentasRopaContext.Provider value={{ ventas, addVenta }}>{children}</VentasRopaContext.Provider>
  );
}

export function useVentasRopa() {
  const ctx = useContext(VentasRopaContext);
  if (!ctx) throw new Error("useVentasRopa requiere VentasRopaProvider");
  return ctx;
}
