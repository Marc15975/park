"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth/dal";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { clearAttempts, registerAttempt } from "@/lib/auth/rate-limit";
import { createSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import type { FormState } from "@/lib/validation/form-state";
import { readForm } from "@/lib/validation/read-form";
import { changePasswordSchema, personSchema } from "@/lib/validation/user";

const FIELDS = ["firstName", "lastName", "nationalId", "phone", "birthDate"] as const;

// Las dos acciones actúan siempre sobre el usuario de la sesión, nunca sobre un id recibido.

export async function saveProfile(_state: FormState, form: FormData): Promise<FormState> {
  const me = await requireUser();
  const values = readForm(form, FIELDS);
  const parsed = personSchema.safeParse(values);
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors, values };

  await db.user.update({ where: { id: me.id }, data: parsed.data });
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}

export async function changePassword(_state: FormState, form: FormData): Promise<FormState> {
  const me = await requireUser();
  const parsed = changePasswordSchema.safeParse(
    readForm(form, ["currentPassword", "password", "confirmation"]),
  );
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors };

  const key = `password|${me.id}`;
  if (!(await registerAttempt(key))) return { message: "Demasiados intentos. Espera un minuto." };

  const user = await db.user.findUniqueOrThrow({ where: { id: me.id }, select: { passwordHash: true } });
  if (!user.passwordHash || !(await verifyPassword(parsed.data.currentPassword, user.passwordHash))) {
    return { errors: { currentPassword: ["La contraseña actual no es correcta"] } };
  }

  await clearAttempts(key);
  await db.$transaction([
    db.user.update({
      where: { id: me.id },
      data: { passwordHash: await hashPassword(parsed.data.password) },
    }),
    db.session.deleteMany({ where: { userId: me.id } }),
  ]);
  // Se cierran las demás sesiones y esta continúa con una nueva.
  await createSession(me.id);
  return { ok: true };
}
