import "server-only";
import { db } from "@/lib/db";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 60 * 1000;

/** Registra el intento y devuelve false si ya hubo demasiados en el último minuto. */
export async function registerAttempt(key: string) {
  const since = new Date(Date.now() - WINDOW_MS);
  await db.loginAttempt.deleteMany({ where: { createdAt: { lt: since } } });
  // Primero se anota y después se cuenta: así las peticiones simultáneas no se cuelan.
  await db.loginAttempt.create({ data: { key } });
  return (await db.loginAttempt.count({ where: { key } })) <= MAX_ATTEMPTS;
}

export async function clearAttempts(key: string) {
  await db.loginAttempt.deleteMany({ where: { key } });
}
