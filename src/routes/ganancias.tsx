import { createFileRoute } from "@tanstack/react-router";
import { Info, Package, Plus, Shirt, TrendingUp } from "lucide-react";
import { useState } from "react";
import { DemoBadge } from "@/components/DemoBadge";
import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { CostoPacaFormDialog } from "@/components/ganancias/CostoPacaFormDialog";
import { CostosPacaTable } from "@/components/ganancias/CostosPacaTable";
import { GananciasChart } from "@/components/ganancias/GananciasChart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCostosPaca } from "@/context/CostosPacaContext";
import { useVentasRopa } from "@/context/VentasRopaContext";
import { formatUSD } from "@/lib/format";
import { calcularGanancias, periodosDisponibles } from "@/lib/ganancias";

const formatPeriodo = (periodo: string) =>
  new Intl.DateTimeFormat("es-EC", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${periodo}-01T00:00:00Z`));

export const Route = createFileRoute("/ganancias")({
  head: () => ({
    meta: [
      { title: "Ganancias · De Moda con Vivi" },
      {
        name: "description",
        content:
          "Estimación provisional de ganancias de ropa a partir de ventas y costos de pacas en el prototipo De Moda con Vivi.",
      },
      { property: "og:title", content: "Ganancias · De Moda con Vivi" },
      {
        property: "og:description",
        content:
          "Estimación provisional de ganancias de ropa a partir de ventas y costos de pacas en el prototipo De Moda con Vivi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GananciasPage,
});

function GananciasPage() {
  const { ventas } = useVentasRopa();
  const { costos } = useCostosPaca();
  const [periodo, setPeriodo] = useState("todos");
  const [formOpen, setFormOpen] = useState(false);
  const periodos = periodosDisponibles(ventas, costos);
  const resumen = calcularGanancias(ventas, costos, periodo);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="Ganancias"
        description="Estimación provisional basada en ventas de ropa y costos de pacas."
        extra={
          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            <DemoBadge />
            <Button onClick={() => setFormOpen(true)}>
              <Plus className="size-4" />
              Agregar costo de paca
            </Button>
          </div>
        }
      />

      <div className="mb-5 flex items-start gap-2 rounded-lg border border-dashed bg-accent/50 p-3 text-sm text-accent-foreground">
        <Info className="mt-0.5 size-4 shrink-0" />
        <div className="space-y-1">
          <p>
            <strong>Cálculo provisional y simplificado:</strong> la ganancia estimada no incluye
            necesariamente todos los gastos del negocio y debe validarse con el cliente.
          </p>
          <p>
            Las ventas de chucherías se presentan por separado en su módulo y no se incluyen
            inicialmente en esta fórmula, porque su tratamiento todavía no fue definido.
          </p>
        </div>
      </div>

      <div className="mb-5 grid gap-3 border-y py-4 sm:grid-cols-[minmax(0,20rem)_1fr] sm:items-end">
        <div className="grid gap-1.5">
          <Label htmlFor="ganancias-periodo">Período</Label>
          <Select value={periodo} onValueChange={setPeriodo}>
            <SelectTrigger id="ganancias-periodo" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos los períodos</SelectItem>
              {periodos.map((item) => (
                <SelectItem key={item} value={item}>
                  {formatPeriodo(item)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <p className="text-sm text-muted-foreground sm:pb-2.5">
          {resumen.ventasRopa.length} registros de ropa y {resumen.costos.length} costos en el
          período seleccionado.
        </p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <KpiCard
          label="Venta total de ropa"
          value={formatUSD(resumen.ventaTotalRopa)}
          hint="Suma de los subtotales de ropa del período"
          icon={Shirt}
        />
        <KpiCard
          label="Costo de pacas"
          value={formatUSD(resumen.costoTotalPacas)}
          hint="Suma de los costos registrados en el período"
          icon={Package}
        />
        <KpiCard
          label="Ganancia estimada"
          value={formatUSD(resumen.gananciaEstimada)}
          hint="Venta total de ropa − costo total de pacas"
          icon={TrendingUp}
        />
      </div>

      <div className="mb-6">
        <GananciasChart resumen={resumen} />
      </div>

      <Card className="shadow-soft">
        <CardHeader className="flex flex-row items-start justify-between gap-2">
          <div>
            <CardTitle className="font-display">Costos de pacas</CardTitle>
            <CardDescription>Fecha, descripción y monto de cada costo registrado</CardDescription>
          </div>
          <DemoBadge />
        </CardHeader>
        <CardContent>
          <CostosPacaTable costos={resumen.costos} />
          <div className="flex flex-wrap justify-between gap-2 border-t pt-4 font-semibold">
            <span>Costo total de pacas del período</span>
            <span>{formatUSD(resumen.costoTotalPacas)}</span>
          </div>
        </CardContent>
      </Card>

      {formOpen && <CostoPacaFormDialog onClose={() => setFormOpen(false)} />}
    </div>
  );
}
