import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useClientes } from "@/context/ClientesContext";
import { useVentasRopa } from "@/context/VentasRopaContext";
import {
  articulosRopa,
  fundasCliente,
  subtotalArticulo,
  totalVentas,
  validateVenta,
  type VentaInput,
  type CategoriaVenta,
} from "@/lib/ventas-ropa";
import { formatUSD } from "@/lib/format";

type Linea = { key: string; tipo: string; otro: string; precio: string; cantidad: string };
const nuevaLinea = (): Linea => ({
  key: crypto.randomUUID(),
  tipo: "",
  otro: "",
  precio: "",
  cantidad: "1",
});

export function VentaFormDialog({
  onClose,
  categoria = "ROPA",
}: {
  onClose: () => void;
  categoria?: CategoriaVenta;
}) {
  const { clientes } = useClientes();
  const { ventas, addVenta } = useVentasRopa();
  const [clienteId, setClienteId] = useState("");
  const [fecha, setFecha] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  });
  const [modoFunda, setModoFunda] = useState("nueva");
  const [funda, setFunda] = useState("");
  const [lineas, setLineas] = useState<Linea[]>(() => [nuevaLinea()]);
  const [errors, setErrors] = useState<string[]>([]);
  const cliente = clientes.find((c) => c.id === clienteId);
  const existentes = fundasCliente(ventas, clienteId);
  const ocupadas = [
    ...new Set(ventas.filter((v) => v.clienteId !== clienteId).map((v) => v.funda)),
  ];
  const articulos = lineas.map((l) => ({
    articulo: categoria === "CHUCHERÍAS" || l.tipo === "Otro" ? l.otro : l.tipo,
    precio: Number(l.precio),
    cantidad: Number(l.cantidad),
  }));
  const total = totalVentas(
    articulos.filter((a) => Number.isFinite(a.precio) && Number.isFinite(a.cantidad)),
  );
  const update = (key: string, patch: Partial<Linea>) =>
    setLineas((rows) => rows.map((l) => (l.key === key ? { ...l, ...patch } : l)));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const input: VentaInput = { categoria, clienteId, fecha, funda, articulos };
    const errs = validateVenta(input, clientes, ventas);
    setErrors(errs);
    if (errs.length) return;
    try {
      const count = addVenta(input);
      toast.success(
        `Venta registrada: ${count} ${count === 1 ? "artículo" : "artículos"} en la funda ${funda.trim()}`,
      );
      onClose();
    } catch (error) {
      setErrors([error instanceof Error ? error.message : "No se pudo registrar la venta."]);
    }
  };

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-display">
            {categoria === "ROPA" ? "Nueva venta de ropa" : "Nueva venta de chucherías"}
          </DialogTitle>
          <DialogDescription>Registro de compra · USD · DEMOSTRACIÓN</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} noValidate className="grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="venta-cliente">Cliente *</Label>
              <Select
                value={clienteId}
                onValueChange={(id) => {
                  setClienteId(id);
                  setFunda("");
                  setModoFunda("nueva");
                }}
              >
                <SelectTrigger id="venta-cliente">
                  <SelectValue placeholder="Seleccionar cliente" />
                </SelectTrigger>
                <SelectContent>
                  {clientes.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {!clientes.length && (
                <p className="text-sm text-destructive">No hay clientes disponibles.</p>
              )}
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="venta-ciudad">Ciudad</Label>
              <Input
                id="venta-ciudad"
                value={cliente?.ciudad ?? ""}
                readOnly
                placeholder="—"
                className="bg-muted"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="venta-fecha">Fecha *</Label>
              <Input
                id="venta-fecha"
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="venta-funda-opcion">Funda *</Label>
              <Select
                value={modoFunda}
                disabled={!clienteId}
                onValueChange={(v) => {
                  setModoFunda(v);
                  setFunda(v === "nueva" ? "" : v.slice(9));
                }}
              >
                <SelectTrigger id="venta-funda-opcion">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nueva">Asignar número nuevo</SelectItem>
                  {existentes.map((n) => (
                    <SelectItem key={n} value={`existente${n}`}>
                      Funda {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {modoFunda === "nueva" && (
                <Input
                  aria-label="Número de funda nuevo"
                  placeholder="Número de funda"
                  disabled={!clienteId}
                  value={funda}
                  onChange={(e) => setFunda(e.target.value)}
                />
              )}
            </div>
          </div>
          {clienteId && (
            <div className="text-xs text-muted-foreground break-words space-y-1">
              <p>
                Fundas de {cliente?.nombre}: {existentes.join(", ") || "Ninguna"}.
              </p>
              <p>Fundas de otros clientes: {ocupadas.join(", ") || "Ninguna"}.</p>
            </div>
          )}
          <section className="border-t pt-4 space-y-3">
            <h2 className="font-semibold">Artículos</h2>
            {lineas.map((l, index) => {
              const a = articulos[index];
              return (
                <fieldset key={l.key} className="min-w-0 border-b pb-4 space-y-3">
                  <legend className="mb-2 text-sm font-semibold text-brand-violet">
                    Artículo {index + 1}
                  </legend>
                  <div className="grid items-end gap-3 grid-cols-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
                    <div className="grid gap-1.5 col-span-2 sm:col-span-1">
                      <Label htmlFor={`tipo-${l.key}`}>Artículo *</Label>
                      {categoria === "CHUCHERÍAS" ? (
                        <Input
                          id={`tipo-${l.key}`}
                          value={l.otro}
                          onChange={(e) => update(l.key, { otro: e.target.value })}
                        />
                      ) : (
                        <Select value={l.tipo} onValueChange={(tipo) => update(l.key, { tipo })}>
                          <SelectTrigger id={`tipo-${l.key}`}>
                            <SelectValue placeholder="Seleccionar artículo" />
                          </SelectTrigger>
                          <SelectContent>
                            {articulosRopa.map((tipo) => (
                              <SelectItem key={tipo} value={tipo}>
                                {tipo}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor={`precio-${l.key}`}>Precio USD *</Label>
                      <Input
                        id={`precio-${l.key}`}
                        type="number"
                        inputMode="decimal"
                        min="0.01"
                        step="0.01"
                        value={l.precio}
                        onChange={(e) => update(l.key, { precio: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor={`cantidad-${l.key}`}>Cantidad *</Label>
                      <Input
                        id={`cantidad-${l.key}`}
                        type="number"
                        inputMode="numeric"
                        min="1"
                        step="1"
                        value={l.cantidad}
                        onChange={(e) => update(l.key, { cantidad: e.target.value })}
                      />
                    </div>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      disabled={lineas.length === 1}
                      title={`Quitar artículo ${index + 1}`}
                      aria-label={`Quitar artículo ${index + 1}`}
                      onClick={() => setLineas((rows) => rows.filter((row) => row.key !== l.key))}
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                  {categoria === "ROPA" && l.tipo === "Otro" && (
                    <div className="grid gap-1.5">
                      <Label htmlFor={`otro-${l.key}`}>Nombre del artículo *</Label>
                      <Input
                        id={`otro-${l.key}`}
                        value={l.otro}
                        onChange={(e) => update(l.key, { otro: e.target.value })}
                      />
                    </div>
                  )}
                  <p className="text-right text-sm text-muted-foreground">
                    Subtotal:{" "}
                    <strong className="text-foreground">
                      {formatUSD(
                        a &&
                          Number.isFinite(a.precio) &&
                          Number.isFinite(a.cantidad) &&
                          a.precio > 0 &&
                          a.cantidad > 0
                          ? subtotalArticulo(a)
                          : 0,
                      )}
                    </strong>
                  </p>
                </fieldset>
              );
            })}
            <Button
              type="button"
              variant="outline"
              onClick={() => setLineas((rows) => [...rows, nuevaLinea()])}
            >
              <Plus className="size-4" />
              Agregar artículo
            </Button>
          </section>
          {errors.length > 0 && (
            <ul role="alert" className="list-disc pl-5 text-sm text-destructive space-y-1">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap justify-between gap-2 border-t pt-4 font-semibold">
            <span>Total de la operación</span>
            <span aria-live="polite">{formatUSD(total)}</span>
          </div>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">Guardar venta</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
