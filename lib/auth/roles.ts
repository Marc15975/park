import type { Role } from "../../generated/prisma/enums";

export const SECCIONES = {
  "/panel/mis-compras": { titulo: "Mis compras", roles: ["CLIENTE"] },
  "/panel/caja": { titulo: "Caja", roles: ["CAJERO"] },
  "/panel/admin": { titulo: "Administración", roles: [] },
} as const satisfies Record<string, { titulo: string; roles: readonly Role[] }>;

export type Seccion = keyof typeof SECCIONES;

/** El administrador puede entrar a todo. */
export function puedeAcceder(rol: Role, seccion: Seccion) {
  const permitidos: readonly Role[] = SECCIONES[seccion].roles;
  return rol === "ADMIN" || permitidos.includes(rol);
}

export function seccionesDe(rol: Role) {
  return (Object.keys(SECCIONES) as Seccion[]).filter((s) => puedeAcceder(rol, s));
}
