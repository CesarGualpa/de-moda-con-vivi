// Espacio reservado para el logo original de "De Moda con Vivi".
export function LogoPlaceholder({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 text-[9px] font-medium text-primary"
        title="Espacio para el logo"
      >
        LOGO
      </div>
      {!compact && (
        <div className="min-w-0 leading-tight">
          <p className="truncate font-display text-lg font-semibold text-sidebar-foreground">De Moda con Vivi</p>
          <p className="truncate text-xs text-muted-foreground">Gestión comercial</p>
        </div>
      )}
    </div>
  );
}
