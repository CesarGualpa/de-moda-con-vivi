import { formatUSD } from "@/lib/format";
import type { CostoPaca } from "@/lib/ganancias";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const formatFecha = (fecha: string) =>
  new Intl.DateTimeFormat("es-EC", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${fecha}T00:00:00Z`));

export function CostosPacaTable({ costos }: { costos: CostoPaca[] }) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Fecha</TableHead>
            <TableHead>Descripción</TableHead>
            <TableHead className="text-right">Monto</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {costos.length ? (
            costos.map((costo) => (
              <TableRow key={costo.id}>
                <TableCell className="whitespace-nowrap">{formatFecha(costo.fecha)}</TableCell>
                <TableCell className="min-w-48">{costo.descripcion}</TableCell>
                <TableCell className="text-right font-medium whitespace-nowrap">
                  {formatUSD(costo.monto)}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={3} className="py-8 text-center text-muted-foreground">
                No hay costos de pacas en este período.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
