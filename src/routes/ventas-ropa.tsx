import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Info, Plus, Search, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DemoBadge } from "@/components/DemoBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { VentaFormDialog } from "@/components/ventas-ropa/VentaFormDialog";
import { VentasRopaTable } from "@/components/ventas-ropa/VentasRopaTable";
import { useClientes } from "@/context/ClientesContext";
import { useVentasRopa } from "@/context/VentasRopaContext";
import { articulosRopa, filtrarVentas, totalVentas } from "@/lib/ventas-ropa";
import { formatUSD } from "@/lib/format";

export const Route = createFileRoute("/ventas-ropa")({
  head: () => ({
    meta: [
      { title: "Ventas de ropa · De Moda con Vivi" },
      {
        name: "description",
        content:
          "Registro de prendas, clientes y compras agrupadas por funda en el prototipo De Moda con Vivi.",
      },
      { property: "og:title", content: "Ventas de ropa · De Moda con Vivi" },
      {
        property: "og:description",
        content:
          "Registro de prendas, clientes y compras agrupadas por funda en el prototipo De Moda con Vivi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VentasRopaPage,
});

function VentasRopaPage() {
  const { clientes } = useClientes();
  const { ventas } = useVentasRopa();
  const [formOpen, setFormOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [articulo, setArticulo] = useState("");
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const visibles = filtrarVentas(ventas, clientes, { query, articulo, desde, hasta });
  const rangoInvalido = !!desde && !!hasta && desde > hasta;
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="Ventas de ropa"
        description="Compras y artículos por cliente."
        extra={
          <Button className="self-start sm:self-auto" onClick={() => setFormOpen(true)}>
            <Plus className="size-4" />
            Nueva venta
          </Button>
        }
      />
      <div className="mb-5 flex items-start gap-2 rounded-lg border border-dashed bg-accent/50 p-3 text-sm text-accent-foreground">
        <Info className="mt-0.5 size-4 shrink-0" />
        <p>
          La agrupación por funda y su asignación exclusiva a un cliente son{" "}
          <strong>reglas provisionales</strong>, pendientes de validar. Una funda puede repetirse en
          varios artículos. Los cambios se pierden al recargar.
        </p>
      </div>
      <div className="grid gap-3 border-y py-4 mb-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="grid gap-1.5">
          <Label htmlFor="ventas-buscar">Buscar</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="ventas-buscar"
              placeholder="Cliente, artículo o funda"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="ventas-articulo">Artículo</Label>
          <Select
            value={articulo || "todos"}
            onValueChange={(v) => setArticulo(v === "todos" ? "" : v)}
          >
            <SelectTrigger id="ventas-articulo">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos los artículos</SelectItem>
              {articulosRopa.map((a) => (
                <SelectItem key={a} value={a}>
                  {a}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="ventas-desde">Desde</Label>
          <Input
            id="ventas-desde"
            type="date"
            value={desde}
            onChange={(e) => setDesde(e.target.value)}
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="ventas-hasta">Hasta</Label>
          <Input
            id="ventas-hasta"
            type="date"
            value={hasta}
            onChange={(e) => setHasta(e.target.value)}
          />
        </div>
      </div>
      {rangoInvalido && (
        <p role="alert" className="mb-3 text-sm text-destructive">
          La fecha desde no puede ser posterior a la fecha hasta.
        </p>
      )}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <span>
          {visibles.length} de {ventas.length} registros
        </span>
        <div className="flex items-center gap-3">
          {(query || articulo || desde || hasta) && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setQuery("");
                setArticulo("");
                setDesde("");
                setHasta("");
              }}
            >
              <X className="size-4" />
              Limpiar filtros
            </Button>
          )}
          <DemoBadge />
        </div>
      </div>
      <div className="min-w-0">
        <VentasRopaTable ventas={visibles} clientes={clientes} />
      </div>
      <div className="mt-4 flex flex-wrap justify-between gap-2 border-t pt-4 font-semibold">
        <span>Total de registros visibles</span>
        <span>{formatUSD(totalVentas(visibles))}</span>
      </div>
      {formOpen && <VentaFormDialog onClose={() => setFormOpen(false)} />}
    </div>
  );
}
