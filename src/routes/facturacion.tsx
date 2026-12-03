import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Info, Printer } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ResumenCompra } from "@/components/facturacion/ResumenCompra";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useClientes } from "@/context/ClientesContext";
import { useVentasRopa } from "@/context/VentasRopaContext";
import { obtenerResumenCompra } from "@/lib/facturacion";
import { fundasCliente } from "@/lib/ventas-ropa";

export const Route = createFileRoute("/facturacion")({
  head: () => ({
    meta: [
      { title: "Facturación · De Moda con Vivi" },
      {
        name: "description",
        content:
          "Resumen de compra por cliente y funda, con artículos de ropa y chucherías, subtotales y total general en el prototipo De Moda con Vivi.",
      },
      { property: "og:title", content: "Facturación · De Moda con Vivi" },
      {
        property: "og:description",
        content:
          "Resumen de compra por cliente y funda, con artículos de ropa y chucherías, subtotales y total general en el prototipo De Moda con Vivi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FacturacionPage,
});

function FacturacionPage() {
  const { clientes } = useClientes();
  const { ventas } = useVentasRopa();
  const [clienteId, setClienteId] = useState("");
  const [funda, setFunda] = useState("");
  const [fechaConsulta, setFechaConsulta] = useState("");

  const cliente = clientes.find((item) => item.id === clienteId);
  const fundas = cliente ? fundasCliente(ventas, cliente.id) : [];
  const resumen = cliente && funda ? obtenerResumenCompra(ventas, cliente.id, funda) : null;

  useEffect(() => {
    setFechaConsulta(
      new Intl.DateTimeFormat("es-EC", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }).format(new Date()),
    );
  }, []);

  useEffect(() => {
    if (clienteId && !cliente) {
      setClienteId("");
      setFunda("");
    }
  }, [cliente, clienteId]);

  useEffect(() => {
    if (funda && !fundas.includes(funda)) setFunda("");
  }, [funda, fundas]);

  return (
    <div className="mx-auto max-w-5xl print:max-w-none">
      <div className="print:hidden">
        <PageHeader
          title="Facturación"
          description="Consulta e imprime un resumen de compra por cliente y funda."
          extra={
            <Button
              className="self-start sm:self-auto"
              disabled={!resumen?.articulos.length}
              onClick={() => window.print()}
            >
              <Printer className="size-4" />
              Imprimir
            </Button>
          }
        />
        <div className="mb-5 flex items-start gap-2 rounded-lg border border-dashed bg-accent/50 p-3 text-sm text-accent-foreground">
          <Info className="mt-0.5 size-4 shrink-0" />
          <p>
            Este resumen es una demostración informativa, no una factura electrónica ni un
            comprobante con validez tributaria.
          </p>
        </div>
        <Card className="mb-5">
          <CardContent className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
            <div className="grid gap-1.5">
              <Label htmlFor="facturacion-cliente">Cliente</Label>
              <Select
                value={clienteId}
                onValueChange={(value) => {
                  setClienteId(value);
                  setFunda("");
                }}
              >
                <SelectTrigger id="facturacion-cliente" className="w-full">
                  <SelectValue placeholder="Selecciona un cliente" />
                </SelectTrigger>
                <SelectContent>
                  {clientes.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="facturacion-funda">Número de funda</Label>
              <Select value={funda} onValueChange={setFunda} disabled={!cliente || !fundas.length}>
                <SelectTrigger id="facturacion-funda" className="w-full">
                  <SelectValue
                    placeholder={
                      !cliente
                        ? "Primero selecciona un cliente"
                        : fundas.length
                          ? "Selecciona una funda"
                          : "Sin fundas registradas"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {fundas.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>

      {resumen?.articulos.length && cliente ? (
        <ResumenCompra
          cliente={cliente}
          funda={funda}
          fechaConsulta={fechaConsulta}
          articulos={resumen.articulos}
          totalGeneral={resumen.totalGeneral}
        />
      ) : (
        <Card className="border-dashed print:hidden">
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            {!cliente
              ? "Selecciona un cliente para consultar sus compras."
              : !fundas.length
                ? "Este cliente no tiene compras ni fundas registradas en Ventas de ropa ni Chucherías."
                : "Selecciona una funda para ver los artículos y el total general."}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
