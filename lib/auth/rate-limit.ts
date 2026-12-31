import "server-only";
import { db } from "@/lib/db";

const MAXIMO = 5;
const VENTANA_MS = 60 * 1000;

/** Registra el intento y devuelve false si ya hubo demasiados en el último minuto. */
export async function registrarIntento(clave: string) {
  const desde = new Date(Date.now() - VENTANA_MS);
  await db.loginAttempt.deleteMany({ where: { createdAt: { lt: desde } } });
  // Primero se anota y después se cuenta: así las peticiones simultáneas no se cuelan.
  await db.loginAttempt.create({ data: { clave } });
  return (await db.loginAttempt.count({ where: { clave } })) <= MAXIMO;
}

export async function limpiarIntentos(clave: string) {
  await db.loginAttempt.deleteMany({ where: { clave } });
}
