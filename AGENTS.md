<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project rules

- Demo data lives in src/data/*.ts, module list (nav + placeholders) in src/data/modules.ts — single place to swap in real data later.
- AppShell wraps Outlet in the pathless _simulated layout, while shared data providers stay mounted in __root.tsx so signing in or out never resets module data during navigation.
- Clientes live in ClientesContext (src/context), mounted in __root.tsx, so future modules (Ventas) can read/select them; Cliente.id is internal, never the cédula.
- All sale records live in VentasRopaContext inside ClientesProvider, differentiated by categoria; validation, totals and bag ownership use the full collection so clothing, candy and billing cannot diverge. Bag numbers group rows, never identify records; client snapshots are deletion fallbacks.
- VentasPage and VentaFormDialog serve both sale categories with category-specific article controls, preserving a single set of list and form behaviors.
- Pacas costs live in CostosPacaContext, mounted in __root.tsx, so Ganancias retains in-memory additions while navigating; its estimated profit derives only from shared clothing sales and those costs for the same selected period.
- Sale rows carry operacionId (shared by articles saved together); dashboard counts operations by it, never by funda. Dashboard metrics derive in src/lib/dashboard.ts from shared contexts and calcularGanancias.
- Render the uploaded business logo through BrandLogo in the sidebar and purchase summary; share its asset pointer to keep both presentations consistent.
- Simulated auth uses a per-router store exposed through React Context; client-only guards restore only a boolean sessionStorage flag, because this educational UI gate is not real authentication or server security.
