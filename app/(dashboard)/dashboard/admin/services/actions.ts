"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { requireAccess } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { removeImage, saveImage } from "@/lib/storage/images";
import { idSchema } from "@/lib/validation/category";
import type { FormState } from "@/lib/validation/form-state";
import { detectImage, MAX_IMAGE_BYTES } from "@/lib/validation/image";
import { serviceSchema } from "@/lib/validation/service";

const LIST = "/dashboard/admin/services";

const hasCode = (error: unknown, code: string) =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === code;

/** Crea (id null) o actualiza un servicio. */
export async function saveService(id: number | null, _state: FormState, form: FormData): Promise<FormState> {
  await requireAccess("/dashboard/admin");

  const text = (field: string) => String(form.get(field) ?? "");
  const values = {
    name: text("name"),
    description: text("description"),
    price: text("price"),
    categoryId: text("categoryId"),
  };
  const parsed = serviceSchema.safeParse(values);
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors, values };

  const serviceId = id === null ? null : idSchema.parse(id);
  const duplicated = { errors: { name: ["Ya existe un servicio con ese nombre"] }, values };

  const sameName = await db.service.findFirst({
    where: {
      name: { equals: parsed.data.name, mode: "insensitive" },
      ...(serviceId && { id: { not: serviceId } }),
    },
    select: { id: true },
  });
  if (sameName) return duplicated;

  const current = serviceId
    ? await db.service.findUnique({ where: { id: serviceId }, select: { image: true } })
    : null;
  if (serviceId && !current) return { message: "Ese servicio ya no existe.", values };

  const invalidImage = (message: string) => ({ errors: { image: [message] }, values });
  const file = form.get("image");
  let newImage: string | undefined;
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_IMAGE_BYTES) return invalidImage("La imagen no puede pasar de 2 MB");
    const bytes = Buffer.from(await file.arrayBuffer());
    const extension = detectImage(bytes);
    if (!extension) return invalidImage("Usa una imagen JPG, PNG o WEBP");
    newImage = await saveImage(bytes, extension);
  }

  // `undefined` deja la imagen como está; `null` la quita.
  const image = newImage ?? (form.get("removeImage") ? null : undefined);
  const data = { ...parsed.data, image };

  try {
    if (serviceId === null) await db.service.create({ data });
    else await db.service.update({ where: { id: serviceId }, data });
  } catch (error) {
    if (newImage) await removeImage(newImage);
    if (hasCode(error, "P2002")) return duplicated;
    if (hasCode(error, "P2003")) return { errors: { categoryId: ["Esa categoría ya no existe"] }, values };
    if (hasCode(error, "P2025")) return { message: "Ese servicio ya no existe.", values };
    throw error;
  }

  if (image !== undefined && current?.image) await removeImage(current.image);
  revalidatePath(LIST);
  return { ok: true };
}

/** Retirar oculta el servicio de las ventas sin borrar su historial. */
export async function setServiceActive(id: number, active: boolean) {
  await requireAccess("/dashboard/admin");
  await db.service.updateMany({
    where: { id: idSchema.parse(id) },
    data: { active: z.boolean().parse(active) },
  });
  revalidatePath(LIST);
}

export async function deleteService(id: number): Promise<FormState> {
  await requireAccess("/dashboard/admin");
  const serviceId = idSchema.parse(id);

  const service = await db.service.findUnique({ where: { id: serviceId }, select: { image: true } });
  try {
    await db.service.deleteMany({ where: { id: serviceId } });
  } catch (error) {
    if (hasCode(error, "P2003")) {
      return { message: "Tiene ventas o turnos: retíralo en lugar de borrarlo." };
    }
    throw error;
  }

  if (service?.image) await removeImage(service.image);
  revalidatePath(LIST);
  return {};
}
