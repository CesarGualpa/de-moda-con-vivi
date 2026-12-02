import { createContext, useContext, useState, type ReactNode } from "react";
import { demoClientes } from "@/data/demo-clientes";
import { normalizeCliente, validateCliente, type Cliente, type ClienteInput } from "@/lib/clientes";

type Ctx = {
  clientes: Cliente[];
  addCliente: (input: ClienteInput) => Cliente;
  updateCliente: (id: string, input: ClienteInput) => void;
  deleteCliente: (id: string) => void;
};

const ClientesContext = createContext<Ctx | null>(null);

// Estado en memoria compartido por toda la app (se reinicia al recargar).
export function ClientesProvider({ children }: { children: ReactNode }) {
  const [clientes, setClientes] = useState<Cliente[]>(demoClientes);

  const assertValid = (input: ClienteInput) => {
    if (Object.keys(validateCliente(input)).length) throw new Error("Nombre y ciudad son obligatorios");
  };

  const value: Ctx = {
    clientes,
    addCliente: (input) => {
      assertValid(input);
      const nuevo: Cliente = { id: crypto.randomUUID(), ...normalizeCliente(input) };
      setClientes((prev) => [nuevo, ...prev]);
      return nuevo;
    },
    updateCliente: (id, input) => {
      assertValid(input);
      setClientes((prev) => prev.map((c) => (c.id === id ? { id, ...normalizeCliente(input) } : c)));
    },
    deleteCliente: (id) => setClientes((prev) => prev.filter((c) => c.id !== id)),
  };

  return <ClientesContext.Provider value={value}>{children}</ClientesContext.Provider>;
}

export function useClientes() {
  const ctx = useContext(ClientesContext);
  if (!ctx) throw new Error("useClientes debe usarse dentro de ClientesProvider");
  return ctx;
}
