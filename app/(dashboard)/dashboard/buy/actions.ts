"use server";

import { revalidatePath } from "next/cache";
import { requireAccess } from "@/lib/auth/dal";
import { registerAttempt } from "@/lib/auth/rate-limit";
import { buildSaleLines } from "@/lib/data/sale-lines";
import { db } from "@/lib/db";
import { purchaseSchema } from "@/lib/validation/purchase";

type Result = { number?: number; message?: string };

/** Compra con pago simulado: no se piden ni se guardan datos de pago. */
export async function createOnlineSale(input: unknown): Promise<Result> {
  const me = await requireAccess("/dashboard/my-purchases");
  // El personal vende en caja: aquí solo compra un cliente, y para sí mismo.
  if (me.role !== "CUSTOMER") return { message: "Las compras en línea son para clientes." };

  const parsed = purchaseSchema.safeParse(input);
  if (!parsed.success) return { message: parsed.error.issues[0].message };

  if (!(await registerAttempt(`buy|${me.id}`))) {
    return { message: "Demasiadas compras seguidas. Espera un minuto." };
  }

  const detail = await buildSaleLines(parsed.data.items.map((item) => ({ ...item, discount: "0" })));
  if ("error" in detail) return { message: detail.error };
  if (detail.total !== parsed.data.expectedTotal) {
    revalidatePath("/dashboard/buy");
    return { message: "Los precios cambiaron. Revisa el total y vuelve a pagar." };
  }

  const customer = await db.user.findUniqueOrThrow({
    where: { id: me.id },
    select: { firstName: true, lastName: true, nationalId: true },
  });
  const sale = await db.sale.create({
    data: {
      channel: "ONLINE",
      customerId: me.id,
      customerName: `${customer.firstName} ${customer.lastName ?? ""}`.trim(),
      customerNationalId: customer.nationalId,
      total: detail.total,
      items: { create: detail.lines },
    },
    select: { number: true },
  });

  revalidatePath("/dashboard", "layout");
  return { number: sale.number };
}
