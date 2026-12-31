import "server-only";
import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { puedeAcceder, type Seccion } from "./roles";
import { leerUsuarioDeSesion } from "./session";

export const usuarioActual = cache(leerUsuarioDeSesion);

export async function exigirUsuario() {
  const usuario = await usuarioActual();
  if (!usuario) redirect("/login");
  return usuario;
}

/** Llamar en cada página, consulta y acción protegida, no solo en el layout. */
export async function exigirAcceso(seccion: Seccion) {
  const usuario = await exigirUsuario();
  if (!puedeAcceder(usuario.rol, seccion)) notFound();
  return usuario;
}
