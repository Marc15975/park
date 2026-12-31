import type { Role } from "../../generated/prisma/enums";

export const ROLE_LABELS: Record<Role, string> = {
  CUSTOMER: "cliente",
  CASHIER: "cajero",
  ADMIN: "admin",
};

export const SECTIONS = {
  "/dashboard/my-purchases": { title: "Mis compras", roles: ["CUSTOMER"] },
  "/dashboard/cashier": { title: "Caja", roles: ["CASHIER"] },
  "/dashboard/admin": { title: "Administración", roles: [] },
} as const satisfies Record<string, { title: string; roles: readonly Role[] }>;

export type Section = keyof typeof SECTIONS;

/** El administrador puede entrar a todo. */
export function canAccess(role: Role, section: Section) {
  const allowed: readonly Role[] = SECTIONS[section].roles;
  return role === "ADMIN" || allowed.includes(role);
}

export function sectionsFor(role: Role) {
  return (Object.keys(SECTIONS) as Section[]).filter((section) => canAccess(role, section));
}
