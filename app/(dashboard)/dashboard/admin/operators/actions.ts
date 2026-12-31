"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { requireAccess } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { idSchema } from "@/lib/validation/category";
import type { FormState } from "@/lib/validation/form-state";
import { readForm } from "@/lib/validation/read-form";
import { shiftSchema } from "@/lib/validation/shift";

const FIELDS = ["userId", "serviceId", "startDate", "endDate"] as const;
const LIST = "/dashboard/admin/operators";

/** Crea (id null) o actualiza un turno. */
export async function saveShift(id: number | null, _state: FormState, form: FormData): Promise<FormState> {
  await requireAccess("/dashboard/admin");

  const values = readForm(form, FIELDS);
  const parsed = shiftSchema.safeParse(values);
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors, values };

  const shiftId = id === null ? null : idSchema.parse(id);
  const { userId, serviceId } = parsed.data;
  const startDate = new Date(parsed.data.startDate);
  const endDate = new Date(parsed.data.endDate);
  const fail = (field: string, message: string) => ({ errors: { [field]: [message] }, values });

  try {
    // Serializable: dos peticiones a la vez no pueden crear turnos que se crucen.
    const result = await db.$transaction(
      async (tx): Promise<FormState> => {
        const current = shiftId ? await tx.shift.findUnique({ where: { id: shiftId } }) : null;
        if (shiftId && !current) return { message: "Ese turno ya no existe.", values };

        // Un turno antiguo conserva su persona y su servicio aunque ya no estén activos.
        if (current?.userId !== userId) {
          const person = await tx.user.findFirst({
            where: { id: userId, active: true, role: { in: ["ADMIN", "CASHIER"] } },
            select: { id: true },
          });
          if (!person) return fail("userId", "Solo se puede asignar personal activo");
        }
        if (current?.serviceId !== serviceId) {
          const service = await tx.service.findFirst({
            where: { id: serviceId, active: true },
            select: { id: true },
          });
          if (!service) return fail("serviceId", "Ese servicio no está disponible");
        }

        const overlap = await tx.shift.findFirst({
          where: {
            userId,
            startDate: { lte: endDate },
            endDate: { gte: startDate },
            ...(shiftId && { id: { not: shiftId } }),
          },
          include: { service: { select: { name: true } } },
        });
        if (overlap) {
          const day = (date: Date) => formatDay(date.toISOString().slice(0, 10));
          return {
            message: `Esa persona ya está en «${overlap.service.name}» del ${day(overlap.startDate)} al ${day(overlap.endDate)}.`,
            values,
          };
        }

        const data = { userId, serviceId, startDate, endDate };
        if (shiftId) await tx.shift.update({ where: { id: shiftId }, data });
        else await tx.shift.create({ data });
        return { ok: true };
      },
      { isolationLevel: "Serializable" },
    );
    if (result.ok) revalidatePath(LIST);
    return result;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2034") {
      return { message: "Otro cambio ocurrió a la vez. Vuelve a intentarlo.", values };
    }
    throw error;
  }
}

export async function deleteShift(id: number): Promise<FormState> {
  await requireAccess("/dashboard/admin");
  await db.shift.deleteMany({ where: { id: idSchema.parse(id) } });
  revalidatePath(LIST);
  return {};
}
