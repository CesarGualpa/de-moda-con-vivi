import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/ModulePlaceholder";
import { modules } from "@/data/modules";

const mod = modules[2]!;

export const Route = createFileRoute("/ventas-ropa")({
  head: () => ({
    meta: [
      { title: `${mod.title} · De Moda con Vivi` },
      { name: "description", content: mod.description },
      { property: "og:title", content: `${mod.title} · De Moda con Vivi` },
      { property: "og:description", content: mod.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ModulePlaceholder module={mod} />,
});
