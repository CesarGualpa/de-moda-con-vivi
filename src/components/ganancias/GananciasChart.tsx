import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, XAxis, YAxis } from "recharts";
import { DemoBadge } from "@/components/DemoBadge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { formatUSD } from "@/lib/format";
import type { ResumenGanancias } from "@/lib/ganancias";

const config = {
  valor: { label: "Importe", color: "var(--primary)" },
} satisfies ChartConfig;

export function GananciasChart({ resumen }: { resumen: ResumenGanancias }) {
  const data = [
    { nombre: "Venta total", valor: resumen.ventaTotalRopa, color: "var(--primary)" },
    { nombre: "Costo de pacas", valor: resumen.costoTotalPacas, color: "var(--brand-violet)" },
    { nombre: "Ganancia estimada", valor: resumen.gananciaEstimada, color: "var(--chart-3)" },
  ];
  return (
    <Card className="shadow-soft">
      <CardHeader className="flex flex-row items-start justify-between gap-2">
        <div>
          <CardTitle className="font-display">Resumen visual</CardTitle>
          <CardDescription>Comparación en USD del período seleccionado</CardDescription>
        </div>
        <DemoBadge />
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="h-[260px] w-full">
          <BarChart data={data} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="nombre" tickLine={false} axisLine={false} interval={0} />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={64}
              tickFormatter={(value) => `$${value}`}
            />
            <ReferenceLine y={0} stroke="var(--border)" />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  hideLabel
                  formatter={(value) => (
                    <span className="font-medium text-foreground">{formatUSD(Number(value))}</span>
                  )}
                />
              }
            />
            <Bar dataKey="valor" radius={[6, 6, 0, 0]}>
              {data.map((item) => (
                <Cell key={item.nombre} fill={item.color} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
        <p className="mt-4 border-t pt-4 text-center text-sm font-semibold">
          VENTA TOTAL DE ROPA − COSTO DE PACAS = GANANCIA ESTIMADA
        </p>
      </CardContent>
    </Card>
  );
}
