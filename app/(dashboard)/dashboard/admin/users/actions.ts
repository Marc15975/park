"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { requireAccess } from "@/lib/auth/dal";
import { hashPassword } from "@/lib/auth/password";
import { db } from "@/lib/db";
import { idSchema } from "@/lib/validation/category";
import type { FormState } from "@/lib/validation/form-state";
import { readForm } from "@/lib/validation/read-form";
import { staffSchema } from "@/lib/validation/user";

const FIELDS = ["firstName", "lastName", "email", "nationalId", "phone", "birthDate", "role"] as const;

/** Crea (id null) o actualiza a un cajero o administrador. */
export async function saveStaff(id: number | null, _state: FormState, form: FormData): Promise<FormState> {
  const me = await requireAccess("/dashboard/admin");

  const values = readForm(form, FIELDS);
  const parsed = staffSchema.safeParse({ ...values, password: String(form.get("password") ?? "") });
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors, values };

  const userId = id === null ? null : idSchema.parse(id);
  const { password, ...data } = parsed.data;

  if (userId === null && !password) return { errors: { password: ["Escribe una contraseña"] }, values };
  // Así siempre queda al menos un administrador: el que está haciendo el cambio.
  if (userId === me.id && data.role !== "ADMIN") {
    return { errors: { role: ["No puedes quitarte el rol de administrador"] }, values };
  }
  if (userId === me.id && password) {
    return { errors: { password: ["Cambia tu contraseña desde «Mi perfil»"] }, values };
  }

  const passwordHash = password ? await hashPassword(password) : undefined;
  try {
    if (userId === null) {
      await db.user.create({ data: { ...data, passwordHash } });
    } else {
      const current = await db.user.findFirst({
        where: { id: userId, role: { in: ["ADMIN", "CASHIER"] } },
        select: { role: true },
      });
      if (!current) return { message: "Ese usuario ya no existe.", values };
      await db.$transaction([
        db.user.update({ where: { id: userId }, data: { ...data, passwordHash } }),
        // Si cambian el rol o la contraseña, se cierran sus sesiones.
        ...(passwordHash || current.role !== data.role
          ? [db.session.deleteMany({ where: { userId } })]
          : []),
      ]);
    }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { errors: { email: ["Ya existe una cuenta con ese correo"] }, values };
    }
    throw error;
  }

  revalidatePath("/dashboard", "layout");
  return { ok: true };
}

export async function setStaffActive(id: number, active: boolean) {
  const me = await requireAccess("/dashboard/admin");
  const userId = idSchema.parse(id);
  if (userId === me.id) return;
  await db.user.updateMany({
    where: { id: userId, role: { in: ["ADMIN", "CASHIER"] } },
    data: { active: z.boolean().parse(active) },
  });
  if (!active) await db.session.deleteMany({ where: { userId } });
  revalidatePath("/dashboard/admin/users");
}
