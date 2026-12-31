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
import { customerSchema } from "@/lib/validation/user";

const FIELDS = ["firstName", "lastName", "email", "nationalId", "phone", "birthDate"] as const;
const LIST = "/dashboard/cashier/customers";

/** Crea (id null) o actualiza un cliente. El rol nunca viene del formulario. */
export async function saveCustomer(id: number | null, _state: FormState, form: FormData): Promise<FormState> {
  const me = await requireAccess("/dashboard/cashier");

  const values = readForm(form, FIELDS);
  const parsed = customerSchema.safeParse({ ...values, password: String(form.get("password") ?? "") });
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors, values };

  const userId = id === null ? null : idSchema.parse(id);
  const { password, ...data } = parsed.data;

  // Un cajero con la contraseña de un cliente podría entrar en su cuenta.
  if (password && me.role !== "ADMIN") {
    return { message: "Solo un administrador puede poner contraseñas.", values };
  }
  if (password && !data.email) {
    return { errors: { email: ["Sin correo no podrá iniciar sesión"] }, values };
  }

  if (data.nationalId) {
    const sameId = await db.user.findFirst({
      where: {
        role: "CUSTOMER",
        nationalId: { equals: data.nationalId, mode: "insensitive" },
        ...(userId && { id: { not: userId } }),
      },
      select: { id: true },
    });
    if (sameId) return { errors: { nationalId: ["Ya hay un cliente con ese carnet"] }, values };
  }

  const current = userId
    ? await db.user.findFirst({
        where: { id: userId, role: "CUSTOMER" },
        select: { email: true, passwordHash: true },
      })
    : null;
  if (userId && !current) return { message: "Ese cliente no existe.", values };
  // Cambiar el correo de una cuenta con acceso permitiría apropiársela.
  if (current?.passwordHash && current.email !== data.email && me.role !== "ADMIN") {
    return { errors: { email: ["Solo un administrador puede cambiar este correo"] }, values };
  }

  const passwordHash = password ? await hashPassword(password) : undefined;
  try {
    if (userId === null) {
      await db.user.create({ data: { ...data, passwordHash, role: "CUSTOMER" } });
    } else {
      await db.user.update({ where: { id: userId, role: "CUSTOMER" }, data: { ...data, passwordHash } });
      if (passwordHash) await db.session.deleteMany({ where: { userId } });
    }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { errors: { email: ["Ya existe una cuenta con ese correo"] }, values };
    }
    throw error;
  }

  revalidatePath(LIST);
  return { ok: true };
}

export async function setCustomerActive(id: number, active: boolean) {
  await requireAccess("/dashboard/admin");
  const userId = idSchema.parse(id);
  const { count } = await db.user.updateMany({
    where: { id: userId, role: "CUSTOMER" },
    data: { active: z.boolean().parse(active) },
  });
  if (count && !active) await db.session.deleteMany({ where: { userId } });
  revalidatePath(LIST);
}
