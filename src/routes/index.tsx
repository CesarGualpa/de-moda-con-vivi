import { createFileRoute } from "@tanstack/react-router";
import { Users, ShoppingBag, DollarSign, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DemoBadge } from "@/components/DemoBadge";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { QuickAccess } from "@/components/dashboard/QuickAccess";
import { demoKpis } from "@/data/demo-dashboard";
import { formatUSD } from "@/lib/format";

export const Route = createFileRoute("/")({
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
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="¡Hola, Vivi! 👋"
        description="Resumen general del negocio. Todos los datos mostrados son ficticios."
        extra={<DemoBadge className="self-start sm:self-auto" />}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Clientes" value={String(demoKpis.clientes)} hint="Registrados · demostración" icon={Users} />
        <KpiCard label="Ventas del mes" value={String(demoKpis.ventasMes)} hint="Diciembre · demostración" icon={ShoppingBag} />
        <KpiCard label="Ingresos" value={formatUSD(demoKpis.ingresosMes)} hint="Del mes · demostración" icon={DollarSign} />
        <KpiCard label="Ganancias" value={formatUSD(demoKpis.gananciasMes)} hint="Del mes · demostración" icon={TrendingUp} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><SalesChart /></div>
        <QuickAccess />
      </div>
    </div>
  );
}
