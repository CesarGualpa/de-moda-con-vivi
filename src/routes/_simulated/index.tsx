import { createFileRoute } from "@tanstack/react-router";
import { Users, ShoppingBag, DollarSign, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DemoBadge } from "@/components/DemoBadge";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { QuickAccess } from "@/components/dashboard/QuickAccess";
import { useEffect, useMemo, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useClientes } from "@/context/ClientesContext";
import { useVentasRopa } from "@/context/VentasRopaContext";
import { useCostosPaca } from "@/context/CostosPacaContext";
import { nombrePeriodo, resumenDashboard, ventasMensuales } from "@/lib/dashboard";
import { formatUSD } from "@/lib/format";

export const Route = createFileRoute("/_simulated/")({
  head: () => ({
    meta: [
      { title: "Inicio · De Moda con Vivi" },
      { name: "description", content: "Panel de inicio del prototipo de gestión comercial de De Moda con Vivi." },
      { property: "og:title", content: "Inicio · De Moda con Vivi" },
      { property: "og:description", content: "Panel de inicio del prototipo de gestión comercial." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { clientes } = useClientes();
  const { ventas } = useVentasRopa();
  const { costos } = useCostosPaca();
  const [actual, setActual] = useState<string | null>(null);
  useEffect(() => setActual(new Date().toISOString().slice(0, 7)), []);
  const periodos = useMemo(() => {
    const set = new Set([...ventas.map((v) => v.fecha), ...costos.map((c) => c.fecha)].map((f) => f.slice(0, 7)));
    if (actual) set.add(actual);
    return [...set].sort().reverse();
  }, [ventas, costos, actual]);
  const [elegido, setElegido] = useState<string | null>(null);
  const periodo = elegido ?? actual ?? periodos[0] ?? "2026-01";
  const r = resumenDashboard(ventas, costos, periodo);
  const mes = nombrePeriodo(periodo);
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="¡Hola, Vivi! 👋"
        description="Resumen calculado con los clientes, ventas y costos registrados en el prototipo."
        extra={<DemoBadge className="self-start sm:self-auto" />}
      />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted-foreground">Mes:</span>
        <Select value={periodo} onValueChange={setElegido}>
          <SelectTrigger className="w-48" aria-label="Mes del resumen"><SelectValue /></SelectTrigger>
          <SelectContent>
            {periodos.map((p) => (
              <SelectItem key={p} value={p}>{nombrePeriodo(p)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Clientes registrados" value={String(clientes.length)} hint="Total actual · demostración" icon={Users} />
        <KpiCard label="Ventas del mes" value={String(r.ventasMes)} hint={`Operaciones en ${mes.toLowerCase()}`} icon={ShoppingBag} />
        <KpiCard label="Ingresos del mes" value={formatUSD(r.ingresosMes)} hint="Ropa + chucherías · demostración" icon={DollarSign} />
        <KpiCard label="Ganancia estimada de ropa" value={formatUSD(r.gananciaRopa)} hint="Ventas de ropa − costos de pacas · provisional" icon={TrendingUp} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><SalesChart data={ventasMensuales(ventas, periodo)} /></div>
        <QuickAccess />
      </div>
    </div>
  );
}
