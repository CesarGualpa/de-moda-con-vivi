import { useEffect, useState, type FormEvent } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { emptyClienteInput, validateCliente, type Cliente, type ClienteInput } from "@/lib/clientes";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cliente?: Cliente | null;
  onSubmit: (input: ClienteInput) => void;
};

const optionalFields: { key: keyof ClienteInput; label: string }[] = [
  { key: "telefono", label: "Teléfono" },
  { key: "cedula", label: "Cédula" },
  { key: "direccion", label: "Dirección" },
];

export function ClienteFormDialog({ open, onOpenChange, cliente, onSubmit }: Props) {
  const [form, setForm] = useState<ClienteInput>(emptyClienteInput);
  const [errors, setErrors] = useState<ReturnType<typeof validateCliente>>({});

  useEffect(() => {
    if (open) {
      setErrors({});
      setForm(cliente ? { ...cliente } : emptyClienteInput);
    }
  }, [open, cliente]);

  const set = (key: keyof ClienteInput, v: string) => setForm((f) => ({ ...f, [key]: v }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateCliente(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit(form);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">{cliente ? "Editar cliente" : "Nuevo cliente"}</DialogTitle>
          <DialogDescription>Los campos marcados con * son obligatorios.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {(["nombre", "ciudad"] as const).map((k) => (
              <div key={k} className="grid gap-1.5">
                <Label htmlFor={`cli-${k}`}>{k === "nombre" ? "Nombre" : "Ciudad"} *</Label>
                <Input id={`cli-${k}`} value={form[k]} onChange={(e) => set(k, e.target.value)} aria-invalid={!!errors[k]} />
                {errors[k] && <p className="text-xs text-destructive">{errors[k]}</p>}
              </div>
            ))}
            {optionalFields.map((f) => (
              <div key={f.key} className={`grid gap-1.5 ${f.key === "direccion" ? "sm:col-span-2" : ""}`}>
                <Label htmlFor={`cli-${f.key}`}>{f.label}</Label>
                <Input id={`cli-${f.key}`} value={form[f.key]} onChange={(e) => set(f.key, e.target.value)} />
              </div>
            ))}
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="cli-observacion">Observación</Label>
            <Textarea id="cli-observacion" rows={2} value={form.observacion} onChange={(e) => set("observacion", e.target.value)} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit">{cliente ? "Guardar cambios" : "Guardar cliente"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
