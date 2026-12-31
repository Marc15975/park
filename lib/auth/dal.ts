import "server-only";
import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { canAccess, type Section } from "./roles";
import { readSessionUser } from "./session";

export const getCurrentUser = cache(readSessionUser);

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

/** Llamar en cada página, consulta y acción protegida, no solo en el layout. */
export async function requireAccess(section: Section) {
  const user = await requireUser();
  if (!canAccess(user.role, section)) notFound();
  return user;
}
