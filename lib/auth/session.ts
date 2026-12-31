import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { COOKIE_SESION } from "./cookie";

const DURACION_MS = 7 * 24 * 60 * 60 * 1000;

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

/** Solo desde una Server Action o un Route Handler (escribe cookies). */
export async function crearSesion(usuarioId: number) {
  await cerrarSesionActual();
  const token = randomBytes(32).toString("base64url");
  const expiraEn = new Date(Date.now() + DURACION_MS);
  await db.session.create({ data: { id: hashToken(token), usuarioId, expiraEn } });
  (await cookies()).set(COOKIE_SESION, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiraEn,
  });
}

/** Solo desde una Server Action o un Route Handler (borra la cookie). */
export async function cerrarSesionActual() {
  const almacen = await cookies();
  const token = almacen.get(COOKIE_SESION)?.value;
  if (!token) return;
  await db.session.deleteMany({ where: { id: hashToken(token) } });
  almacen.delete(COOKIE_SESION);
}

/** Usuario de la sesión vigente, o null. Se lee de la base en cada petición. */
export async function leerUsuarioDeSesion() {
  const token = (await cookies()).get(COOKIE_SESION)?.value;
  if (!token) return null;
  // La caducidad depende de la hora: se comprueba en la petición, no al prerenderizar.
  await connection();
  const sesion = await db.session.findFirst({
    where: { id: hashToken(token), expiraEn: { gt: new Date() }, usuario: { activo: true } },
    select: { usuario: { select: { id: true, nombre: true, rol: true } } },
  });
  return sesion?.usuario ?? null;
}
