import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Cliente } from "@/lib/clientes";

export function ClientesTable({ clientes, onEdit, onDelete }: { clientes: Cliente[]; onEdit: (c: Cliente) => void; onDelete: (c: Cliente) => void }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nombre</TableHead>
          <TableHead>Ciudad</TableHead>
          <TableHead>Teléfono</TableHead>
          <TableHead>Cédula</TableHead>
          <TableHead>Dirección</TableHead>
          <TableHead>Observaciones</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {clientes.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className="py-10 text-center text-muted-foreground">No se encontraron clientes.</TableCell>
          </TableRow>
        ) : (
          clientes.map((c) => (
            <TableRow key={c.id}>
              <TableCell className="font-medium">{c.nombre}</TableCell>
              <TableCell>{c.ciudad}</TableCell>
              <TableCell>{c.telefono}</TableCell>
              <TableCell>{c.cedula}</TableCell>
              <TableCell className="max-w-[200px] truncate">{c.direccion}</TableCell>
              <TableCell className="max-w-[200px] truncate">{c.observacion}</TableCell>
              <TableCell className="text-right whitespace-nowrap">
                <Button size="icon" variant="ghost" aria-label={`Editar ${c.nombre}`} onClick={() => onEdit(c)}><Pencil className="size-4" /></Button>
                <Button size="icon" variant="ghost" aria-label={`Eliminar ${c.nombre}`} onClick={() => onDelete(c)} className="text-destructive hover:text-destructive"><Trash2 className="size-4" /></Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
