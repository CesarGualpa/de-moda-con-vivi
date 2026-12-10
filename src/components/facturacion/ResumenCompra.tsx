import { Card, CardContent } from "@/components/ui/card";
import { BrandLogo } from "@/components/BrandLogo";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatUSD } from "@/lib/format";
import type { Cliente } from "@/lib/clientes";
import type { VentaRopa } from "@/lib/ventas-ropa";
import { subtotalArticulo } from "@/lib/ventas-ropa";

export function ResumenCompra({
  cliente,
  funda,
  fechaConsulta,
  articulos,
  totalGeneral,
}: {
  cliente: Cliente;
  funda: string;
  fechaConsulta: string;
  articulos: VentaRopa[];
  totalGeneral: number;
}) {
  return (
    <Card id="resumen-compra" className="shadow-soft">
      <CardContent className="p-5 sm:p-8">
        <div className="border-b pb-5 text-center">
          <BrandLogo className="mx-auto mb-3 size-20" />
          <p className="font-display text-2xl font-semibold text-brand-violet">De Moda con Vivi</p>
          <h2 className="mt-2 text-base font-bold tracking-wide text-foreground sm:text-lg">
            RESUMEN DE COMPRA - DEMOSTRACIÓN
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Documento informativo sin validez tributaria.
          </p>
        </div>

        <dl className="grid gap-4 border-b py-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Cliente</dt>
            <dd className="mt-0.5 font-semibold text-foreground">{cliente.nombre}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Ciudad</dt>
            <dd className="mt-0.5 font-semibold text-foreground">{cliente.ciudad}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Número de funda</dt>
            <dd className="mt-0.5 font-semibold text-foreground">{funda}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Fecha de consulta</dt>
            <dd className="mt-0.5 font-semibold text-foreground">{fechaConsulta}</dd>
          </div>
        </dl>

        <div className="mt-5 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Descripción</TableHead>
                <TableHead className="text-right">Cantidad</TableHead>
                <TableHead className="text-right whitespace-nowrap">Precio unitario</TableHead>
                <TableHead className="text-right">Subtotal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {articulos.map((articulo) => (
                <TableRow key={articulo.id}>
                  <TableCell className="font-medium">{articulo.articulo}</TableCell>
                  <TableCell className="text-right">{articulo.cantidad}</TableCell>
                  <TableCell className="text-right whitespace-nowrap">
                    {formatUSD(articulo.precio)}
                  </TableCell>
                  <TableCell className="text-right whitespace-nowrap">
                    {formatUSD(subtotalArticulo(articulo))}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3} className="text-right font-bold">
                  TOTAL GENERAL
                </TableCell>
                <TableCell className="text-right font-bold whitespace-nowrap">
                  {formatUSD(totalGeneral)}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
