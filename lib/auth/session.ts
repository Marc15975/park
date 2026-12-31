import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { SESSION_COOKIE } from "./cookie";

const DURATION_MS = 7 * 24 * 60 * 60 * 1000;

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

/** Solo desde una Server Action o un Route Handler (escribe cookies). */
export async function createSession(userId: number) {
  await destroyCurrentSession();
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + DURATION_MS);
  await db.session.create({ data: { id: hashToken(token), userId, expiresAt } });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

/** Solo desde una Server Action o un Route Handler (borra la cookie). */
export async function destroyCurrentSession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return;
  await db.session.deleteMany({ where: { id: hashToken(token) } });
  store.delete(SESSION_COOKIE);
}

/** Usuario de la sesión vigente, o null. Se lee de la base en cada petición. */
export async function readSessionUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  // La caducidad depende de la hora: se comprueba en la petición, no al prerenderizar.
  await connection();
  const session = await db.session.findFirst({
    where: { id: hashToken(token), expiresAt: { gt: new Date() }, user: { active: true } },
    select: { user: { select: { id: true, firstName: true, lastName: true, email: true, role: true } } },
  });
  return session?.user ?? null;
}
