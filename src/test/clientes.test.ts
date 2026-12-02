import { describe, expect, it } from "vitest";
import { emptyClienteInput, filterClientes, validateCliente } from "@/lib/clientes";
import { demoClientes } from "@/data/demo-clientes";

describe("clientes", () => {
  it("exige nombre y ciudad", () => {
    expect(Object.keys(validateCliente({ ...emptyClienteInput, nombre: "  " }))).toEqual(["nombre", "ciudad"]);
  });
  it("acepta solo nombre y ciudad", () => {
    expect(validateCliente({ ...emptyClienteInput, nombre: "Ana", ciudad: "Loja" })).toEqual({});
  });
  it("busca por nombre o ciudad", () => {
    expect(filterClientes(demoClientes, "cuenca").map((c) => c.nombre)).toEqual(["Gabriela Mendoza"]);
    expect(filterClientes(demoClientes, "valeria")).toHaveLength(1);
  });
});
