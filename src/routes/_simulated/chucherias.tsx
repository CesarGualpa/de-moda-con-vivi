import { createFileRoute } from "@tanstack/react-router";
import { VentasPage } from "@/components/ventas-ropa/VentasPage";

export const Route = createFileRoute("/_simulated/chucherias")({
  head: () => ({
    meta: [
      { title: "Chucherías · De Moda con Vivi" },
      {
        name: "description",
        content:
          "Ventas de chucherías de demostración con clientes, artículos y fundas compartidos en De Moda con Vivi.",
      },
      { property: "og:title", content: "Chucherías · De Moda con Vivi" },
      {
        property: "og:description",
        content:
          "Consulta las ventas de chucherías por cliente y funda en este prototipo demostrativo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <VentasPage categoria="CHUCHERÍAS" />,
});
