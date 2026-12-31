"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { requireAccess } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { categorySchema, idSchema } from "@/lib/validation/category";
import type { FormState } from "@/lib/validation/form-state";

const LIST = "/dashboard/admin/categories";

const hasCode = (error: unknown, code: string) =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === code;

/** Crea (id null) o actualiza una categoría. */
export async function saveCategory(id: number | null, _state: FormState, form: FormData): Promise<FormState> {
  await requireAccess("/dashboard/admin");

  const values = {
    name: String(form.get("name") ?? ""),
    description: String(form.get("description") ?? ""),
  };
  const parsed = categorySchema.safeParse(values);
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors, values };

  // El id llega del navegador: también se valida.
  const categoryId = id === null ? null : idSchema.parse(id);
  const duplicated = { errors: { name: ["Ya existe una categoría con ese nombre"] }, values };

  // La base distingue mayúsculas; aquí "Entradas" y "entradas" son la misma.
  const sameName = await db.category.findFirst({
    where: {
      name: { equals: parsed.data.name, mode: "insensitive" },
      ...(categoryId && { id: { not: categoryId } }),
    },
    select: { id: true },
  });
  if (sameName) return duplicated;

  try {
    if (categoryId === null) await db.category.create({ data: parsed.data });
    else await db.category.update({ where: { id: categoryId }, data: parsed.data });
  } catch (error) {
    if (hasCode(error, "P2002")) return duplicated;
    if (hasCode(error, "P2025")) return { message: "Esa categoría ya no existe.", values };
    throw error;
  }

  revalidatePath(LIST);
  redirect(LIST);
}

export async function deleteCategory(id: number): Promise<FormState> {
  await requireAccess("/dashboard/admin");
  const categoryId = idSchema.parse(id);

  try {
    // deleteMany no falla si otra persona ya la borró.
    await db.category.deleteMany({ where: { id: categoryId } });
  } catch (error) {
    if (hasCode(error, "P2003")) {
      return { message: "No se puede borrar: tiene servicios asociados." };
    }
    throw error;
  }

  revalidatePath(LIST);
  return {};
}
