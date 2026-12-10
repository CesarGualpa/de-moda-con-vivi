import { BrandLogo } from "@/components/BrandLogo";

export function LogoPlaceholder({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center ${compact ? "justify-center" : "flex-col gap-2 py-2"}`}>
      <BrandLogo className={compact ? "size-8" : "size-24"} />
      {!compact && (
        <div className="min-w-0 text-center leading-tight">
          <p className="font-display text-lg font-semibold text-sidebar-foreground">De Moda con Vivi</p>
          <p className="mt-1 text-xs text-muted-foreground">Gestión comercial</p>
        </div>
      )}
    </div>
  );
}
