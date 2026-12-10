import { createFileRoute } from "@tanstack/react-router";
import { VentasPage } from "@/components/ventas-ropa/VentasPage";

export const Route = createFileRoute("/_simulated/ventas-ropa")({
  head: () => ({
    meta: [
      { title: "Ventas de ropa · De Moda con Vivi" },
      {
        name: "description",
        content:
          "Registro de prendas, clientes y compras agrupadas por funda en el prototipo De Moda con Vivi.",
      },
      { property: "og:title", content: "Ventas de ropa · De Moda con Vivi" },
      {
        property: "og:description",
        content:
          "Registro de prendas, clientes y compras agrupadas por funda en el prototipo De Moda con Vivi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <VentasPage categoria="ROPA" />,
});
