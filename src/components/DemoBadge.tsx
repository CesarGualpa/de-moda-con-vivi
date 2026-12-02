import { Badge } from "@/components/ui/badge";

export function DemoBadge({ className }: { className?: string }) {
  return (
    <Badge variant="outline" className={`border-accent-foreground/30 bg-accent text-accent-foreground text-[10px] font-semibold tracking-wider ${className ?? ""}`}>
      DEMOSTRACIÓN
    </Badge>
  );
}
