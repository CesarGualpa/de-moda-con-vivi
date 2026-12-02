import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { demoMonthlySales } from "@/data/demo-dashboard";
import { DemoBadge } from "@/components/DemoBadge";

const config = {
  ropa: { label: "Ropa", color: "var(--primary)" },
  chucherias: { label: "Chucherías", color: "var(--brand-violet)" },
} satisfies ChartConfig;

export function SalesChart() {
  return (
    <Card className="shadow-soft">
      <CardHeader className="flex flex-row items-start justify-between gap-2">
        <div>
          <CardTitle className="font-display">Ventas simuladas</CardTitle>
          <CardDescription>Últimos 6 meses, en USD</CardDescription>
        </div>
        <DemoBadge />
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="h-[280px] w-full">
          <BarChart data={demoMonthlySales}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="mes" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={48} tickFormatter={(v) => `$${v}`} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="ropa" fill="var(--color-ropa)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="chucherias" fill="var(--color-chucherias)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
