import {
  ChartColumn,
  FerrisWheel,
  HardHat,
  House,
  ShoppingBag,
  Tags,
  Ticket,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/generated/prisma/enums";
import { canAccess, SECTIONS, type Section } from "@/lib/auth/roles";

export type NavItem = { href: string; label: string; description: string; icon: LucideIcon };
export type NavGroup = { label: string; href: string; items: NavItem[] };

export const HOME = { href: "/dashboard", label: "Inicio", icon: House };

const GROUPS: { section: Section; items: NavItem[] }[] = [
  {
    section: "/dashboard/my-purchases",
    items: [
      {
        href: "/dashboard/my-purchases",
        label: "Mis compras",
        description: "Tus compras y comprobantes",
        icon: ShoppingBag,
      },
    ],
  },
  {
    section: "/dashboard/cashier",
    items: [
      {
        href: "/dashboard/cashier/sales",
        label: "Ventas",
        description: "Registrar ventas y ver comprobantes",
        icon: Ticket,
      },
      {
        href: "/dashboard/cashier/customers",
        label: "Clientes",
        description: "Registrar y editar clientes",
        icon: Users,
      },
    ],
  },
  {
    section: "/dashboard/admin",
    items: [
      {
        href: "/dashboard/admin/reports",
        label: "Reportes",
        description: "Ventas por fechas, servicio y cajero",
        icon: ChartColumn,
      },
      {
        href: "/dashboard/admin/services",
        label: "Servicios",
        description: "Juegos, entradas y precios",
        icon: FerrisWheel,
      },
      {
        href: "/dashboard/admin/categories",
        label: "Categorías",
        description: "Grupos de servicios",
        icon: Tags,
      },
      {
        href: "/dashboard/admin/operators",
        label: "Operadores",
        description: "Turnos del personal",
        icon: HardHat,
      },
      {
        href: "/dashboard/admin/users",
        label: "Usuarios",
        description: "Cajeros y administradores",
        icon: UserCog,
      },
    ],
  },
];

/** Solo decide qué enlaces mostrar. Cada página comprueba el permiso por su cuenta. */
export function navigationFor(role: Role): NavGroup[] {
  return GROUPS.filter((group) => canAccess(role, group.section)).map(({ section, items }) => ({
    label: SECTIONS[section].title,
    href: section,
    items,
  }));
}
