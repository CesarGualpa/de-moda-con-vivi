import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search, Info } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/PageHeader";
import { DemoBadge } from "@/components/DemoBadge";
import { ClientesTable } from "@/components/clientes/ClientesTable";
import { ClienteFormDialog } from "@/components/clientes/ClienteFormDialog";
import { DeleteClienteDialog } from "@/components/clientes/DeleteClienteDialog";
import { useClientes } from "@/context/ClientesContext";
import { filterClientes, type Cliente, type ClienteInput } from "@/lib/clientes";

export const Route = createFileRoute("/clientes")({
  head: () => ({
    meta: [
      { title: "Clientes · De Moda con Vivi" },
      { name: "description", content: "Registro y consulta de clientes del negocio." },
      { property: "og:title", content: "Clientes · De Moda con Vivi" },
      { property: "og:description", content: "Registro y consulta de clientes del negocio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClientesPage,
});

function ClientesPage() {
  const { clientes, addCliente, updateCliente, deleteCliente } = useClientes();
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Cliente | null>(null);
  const [deleting, setDeleting] = useState<Cliente | null>(null);

  const visibles = filterClientes(clientes, query);

  const openNew = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (c: Cliente) => { setEditing(c); setFormOpen(true); };

  const handleSubmit = (input: ClienteInput) => {
    try {
      if (editing) {
        updateCliente(editing.id, input);
        toast.success("Cliente actualizado");
      } else {
        addCliente(input);
        toast.success("Cliente registrado");
      }
      setFormOpen(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "No se pudo guardar el cliente");
    }
  };

  const handleDelete = () => {
    if (!deleting) return;
    deleteCliente(deleting.id);
    toast.success(`Se eliminó a ${deleting.nombre}`);
    setDeleting(null);
  };

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="Clientes"
        description="Registro y consulta de clientes del negocio."
        extra={<Button onClick={openNew} className="self-start sm:self-auto"><Plus className="size-4" />Nuevo cliente</Button>}
      />
      <div className="mb-4 flex items-start gap-2 rounded-xl border border-dashed bg-accent/50 p-3 text-sm text-accent-foreground">
        <Info className="mt-0.5 size-4 shrink-0" />
        <p>Las opciones de <strong>editar</strong> y <strong>eliminar</strong> son funcionalidades propuestas, pendientes de validar con el cliente. Los cambios se pierden al recargar la página.</p>
      </div>
      <Card className="shadow-soft">
        <CardContent className="p-4 sm:p-5">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input aria-label="Buscar cliente" placeholder="Buscar por nombre o ciudad" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span>{visibles.length} de {clientes.length} clientes</span>
              <DemoBadge />
            </div>
          </div>
          <ClientesTable clientes={visibles} onEdit={openEdit} onDelete={setDeleting} />
        </CardContent>
      </Card>
      <ClienteFormDialog open={formOpen} onOpenChange={setFormOpen} cliente={editing} onSubmit={handleSubmit} />
      <DeleteClienteDialog cliente={deleting} onCancel={() => setDeleting(null)} onConfirm={handleDelete} />
    </div>
  );
}
