// Modelo de cliente. `id` es interno y distinto de la cédula; lo usará el futuro módulo de Ventas.
export type Cliente = {
  id: string;
  nombre: string;
  ciudad: string;
  telefono: string;
  cedula: string;
  direccion: string;
  observacion: string;
};

export type ClienteInput = Omit<Cliente, "id">;

export const emptyClienteInput: ClienteInput = {
  nombre: "", ciudad: "", telefono: "", cedula: "", direccion: "", observacion: "",
};

/** Nombre y ciudad son obligatorios; el resto es opcional. */
export function validateCliente(input: ClienteInput): Partial<Record<"nombre" | "ciudad", string>> {
  const errors: Partial<Record<"nombre" | "ciudad", string>> = {};
  if (!input.nombre.trim()) errors.nombre = "El nombre es obligatorio";
  if (!input.ciudad.trim()) errors.ciudad = "La ciudad es obligatoria";
  return errors;
}

export function normalizeCliente(input: ClienteInput): ClienteInput {
  return {
    nombre: input.nombre.trim(), ciudad: input.ciudad.trim(), telefono: input.telefono.trim(),
    cedula: input.cedula.trim(), direccion: input.direccion.trim(), observacion: input.observacion.trim(),
  };
}

export function filterClientes(list: Cliente[], query: string): Cliente[] {
  const q = query.trim().toLocaleLowerCase("es");
  if (!q) return list;
  return list.filter((c) => c.nombre.toLocaleLowerCase("es").includes(q) || c.ciudad.toLocaleLowerCase("es").includes(q));
}
