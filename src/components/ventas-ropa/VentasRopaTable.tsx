import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Cliente } from "@/lib/clientes";
import { subtotalArticulo, type VentaRopa } from "@/lib/ventas-ropa";
import { formatUSD } from "@/lib/format";

export function VentasRopaTable({
  ventas,
  clientes,
}: {
  ventas: VentaRopa[];
  clientes: Cliente[];
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {[
            "Fecha",
            "Cliente",
            "Ciudad",
            "N.º de funda",
            "Artículo",
            "Precio unitario",
            "Cantidad",
            "Subtotal",
          ].map((h, i) => (
            <TableHead
              key={h}
              className={i >= 5 ? "text-right whitespace-nowrap" : "whitespace-nowrap"}
            >
              {h}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {ventas.length ? (
          ventas.map((v) => {
            const cliente = clientes.find((c) => c.id === v.clienteId);
            return (
              <TableRow key={v.id}>
                <TableCell className="whitespace-nowrap">
                  {v.fecha.split("-").reverse().join("/")}
                </TableCell>
                <TableCell className="font-medium whitespace-nowrap">
                  {cliente?.nombre ?? v.nombreCliente}
                </TableCell>
                <TableCell>{cliente?.ciudad ?? v.ciudad}</TableCell>
                <TableCell className="font-semibold text-brand-violet">{v.funda}</TableCell>
                <TableCell>{v.articulo}</TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  {formatUSD(v.precio)}
                </TableCell>
                <TableCell className="text-right">{v.cantidad}</TableCell>
                <TableCell className="text-right font-semibold whitespace-nowrap">
                  {formatUSD(subtotalArticulo(v))}
                </TableCell>
              </TableRow>
            );
          })
        ) : (
          <TableRow>
            <TableCell colSpan={8} className="py-10 text-center text-muted-foreground">
              No se encontraron ventas.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
