import { createContext, useContext, useState, type ReactNode } from "react";
import { demoCostosPacas } from "@/data/demo-costos-pacas";
import { crearCostoPaca, type CostoPaca, type CostoPacaInput } from "@/lib/ganancias";

type Ctx = { costos: CostoPaca[]; addCosto: (input: CostoPacaInput) => CostoPaca };
const CostosPacaContext = createContext<Ctx | null>(null);

export function CostosPacaProvider({ children }: { children: ReactNode }) {
  const [costos, setCostos] = useState(demoCostosPacas);
  const addCosto = (input: CostoPacaInput) => {
    const costo = crearCostoPaca(input, () => crypto.randomUUID());
    setCostos((actuales) => [costo, ...actuales]);
    return costo;
  };
  return (
    <CostosPacaContext.Provider value={{ costos, addCosto }}>{children}</CostosPacaContext.Provider>
  );
}

export function useCostosPaca() {
  const ctx = useContext(CostosPacaContext);
  if (!ctx) throw new Error("useCostosPaca requiere CostosPacaProvider");
  return ctx;
}
