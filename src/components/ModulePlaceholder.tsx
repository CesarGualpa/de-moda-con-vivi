import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "./PageHeader";
import type { AppModule } from "@/data/modules";

export function ModulePlaceholder({ module }: { module: AppModule }) {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title={module.title} description={module.description} />
      <Card className="border-dashed shadow-soft">
        <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-brand text-primary-foreground">
            <module.icon className="size-7" />
          </div>
          <p className="font-medium text-foreground">Módulo en preparación</p>
          <p className="max-w-md text-sm text-muted-foreground">
            Esta sección se desarrollará en una próxima etapa, una vez confirmados los requerimientos con el cliente.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
