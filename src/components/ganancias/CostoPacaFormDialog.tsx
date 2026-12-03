import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCostosPaca } from "@/context/CostosPacaContext";
import { formatUSD } from "@/lib/format";
import { validateCostoPaca } from "@/lib/ganancias";

export function CostoPacaFormDialog({ onClose }: { onClose: () => void }) {
  const { addCosto } = useCostosPaca();
  const [fecha, setFecha] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  });
  const [descripcion, setDescripcion] = useState("");
  const [monto, setMonto] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const input = { fecha, descripcion, monto: Number(monto) };
    const validationErrors = validateCostoPaca(input);
    setErrors(validationErrors);
    if (validationErrors.length) return;
    try {
      const costo = addCosto(input);
      toast.success(`Costo de paca agregado: ${formatUSD(costo.monto)}`);
      onClose();
    } catch (error) {
      setErrors([error instanceof Error ? error.message : "No se pudo agregar el costo."]);
    }
  };

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="w-[calc(100%-2rem)] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">Nuevo costo de paca</DialogTitle>
          <DialogDescription>Registro ficticio en memoria · DEMOSTRACIÓN</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} noValidate className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="costo-fecha">Fecha *</Label>
            <Input
              id="costo-fecha"
              type="date"
              value={fecha}
              onChange={(event) => setFecha(event.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="costo-descripcion">Descripción *</Label>
            <Input
              id="costo-descripcion"
              placeholder="Ej.: Paca de ropa surtida"
              value={descripcion}
              onChange={(event) => setDescripcion(event.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="costo-monto">Monto USD *</Label>
            <Input
              id="costo-monto"
              type="number"
              inputMode="decimal"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={monto}
              onChange={(event) => setMonto(event.target.value)}
            />
          </div>
          {errors.length > 0 && (
            <ul role="alert" className="list-disc space-y-1 pl-5 text-sm text-destructive">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          )}
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">Guardar costo</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
