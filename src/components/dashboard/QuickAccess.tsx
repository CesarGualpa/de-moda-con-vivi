import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { modules } from "@/data/modules";

export function QuickAccess() {
  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="font-display">Accesos rápidos</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2">
        {modules.filter((m) => m.url !== "/").map((m) => (
          <Link
            key={m.url}
            to={m.url}
            className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border p-3 transition-colors hover:border-primary/40 hover:bg-accent"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
              <m.icon className="size-4" />
            </span>
            <span className="truncate text-sm font-medium text-foreground">{m.title}</span>
            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
