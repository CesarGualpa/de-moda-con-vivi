import { LayoutDashboard, Users, Shirt, Candy, Receipt, TrendingUp, type LucideIcon } from "lucide-react";

export type AppModule = {
  title: string;
  url: "/" | "/clientes" | "/ventas-ropa" | "/chucherias" | "/facturacion" | "/ganancias";
  icon: LucideIcon;
  description: string;
};

// Módulos del sistema. Las descripciones son provisionales hasta validarlas con el cliente.
export const modules: AppModule[] = [
  { title: "Inicio", url: "/", icon: LayoutDashboard, description: "Resumen general del negocio." },
  { title: "Clientes", url: "/clientes", icon: Users, description: "Registro y consulta de clientes del negocio." },
  { title: "Ventas de ropa", url: "/ventas-ropa", icon: Shirt, description: "Registro de las ventas de ropa (pendiente de definir con el cliente cómo se agrupan por funda)." },
  { title: "Chucherías", url: "/chucherias", icon: Candy, description: "Registro de las ventas de chucherías." },
  { title: "Facturación", url: "/facturacion", icon: Receipt, description: "Resúmenes de compras y comprobantes de los clientes." },
  { title: "Ganancias", url: "/ganancias", icon: TrendingUp, description: "Resumen de las ganancias del negocio." },
];
