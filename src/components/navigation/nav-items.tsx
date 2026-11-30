import {
  ShoppingCart,
  ChefHat,
  DollarSign,
  Settings,
  BarChart3,
  LayoutDashboard,
  Home,
  FileText,
  Truck,
  BadgePercent,
  Package,
} from "lucide-react";
import type { Rol } from "@/types";
import type { ReactNode } from "react";

export interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
  roles: Rol[];
  /** Short label for bottom nav */
  shortLabel?: string;
}

export const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: "Inicio",
    shortLabel: "Inicio",
    icon: <Home className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO", "VENDEDOR", "CLIENTE"],
  },
  {
    href: "/dashboard/pedidos",
    label: "Pedidos",
    shortLabel: "Pedidos",
    icon: <ShoppingCart className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO", "PRODUCCION", "VENDEDOR", "CLIENTE"],
  },
  {
    href: "/dashboard/produccion",
    label: "Producción",
    shortLabel: "Produc.",
    icon: <ChefHat className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO", "PRODUCCION"],
  },
  {
    href: "/dashboard/monitor",
    label: "Tammy Ops",
    icon: <LayoutDashboard className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO"],
  },
  {
    href: "/dashboard/cobranza",
    label: "Cobranza",
    shortLabel: "Cobros",
    icon: <DollarSign className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO"],
  },
  {
    href: "/dashboard/solicitudes",
    label: "Solicitudes",
    icon: <FileText className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO"],
  },
  {
    href: "/dashboard/reportes/dia",
    label: "Reporte del día",
    icon: <BarChart3 className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO"],
  },
  {
    href: "/dashboard/reportes/distribuidores",
    label: "Reporte Distribuidores",
    icon: <BarChart3 className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO"],
  },
  {
    href: "/dashboard/facturacion",
    label: "Facturación",
    shortLabel: "Facturas",
    icon: <FileText className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO", "VENDEDOR"],
  },
  {
    href: "/dashboard/admin/proveedores/facturas",
    label: "Fact. Proveedores",
    icon: <Truck className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO"],
  },
  {
    href: "/dashboard/admin/inventario",
    label: "Inventario",
    icon: <Package className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO"],
  },
  {
    href: "/dashboard/reportes",
    label: "Reportes",
    icon: <BarChart3 className="h-5 w-5" />,
    roles: ["ADMIN", "OPERARIO"],
  },
  {
    href: "/dashboard/admin/tipos-cliente",
    label: "Tipos de cliente",
    icon: <BadgePercent className="h-5 w-5" />,
    roles: ["ADMIN"],
  },
  {
    href: "/dashboard/admin",
    label: "Administración",
    icon: <Settings className="h-5 w-5" />,
    roles: ["ADMIN"],
  },
];

/** Primary bottom-nav destinations per role (max 4 + Más). */
export function getBottomNavHrefs(rol: Rol): string[] {
  switch (rol) {
    case "PRODUCCION":
      return ["/dashboard/pedidos", "/dashboard/produccion"];
    case "VENDEDOR":
      return ["/dashboard", "/dashboard/pedidos", "/dashboard/facturacion"];
    case "CLIENTE":
      return ["/dashboard", "/dashboard/pedidos"];
    case "OPERARIO":
    case "ADMIN":
    default:
      return ["/dashboard", "/dashboard/pedidos", "/dashboard/produccion", "/dashboard/cobranza"];
  }
}

export function isNavActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname.startsWith(href);
}
