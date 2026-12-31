"use server";

import { revalidatePath } from "next/cache";
import { requireAccess } from "@/lib/auth/dal";
import { buildSaleLines } from "@/lib/data/sale-lines";
import { db } from "@/lib/db";
import type { FormState } from "@/lib/validation/form-state";
import { saleSchema } from "@/lib/validation/sale";

/** Del navegador solo llegan cliente, servicios, cantidades y descuentos: nunca importes. */
export async function createSale(_state: FormState, form: FormData): Promise<FormState> {
  const me = await requireAccess("/dashboard/cashier");

  const list = (field: string) => form.getAll(field).map(String);
  const quantities = list("quantity");
  const discounts = list("discount");
  const parsed = saleSchema.safeParse({
    customerId: String(form.get("customerId") ?? ""),
    items: list("serviceId").map((serviceId, index) => ({
      serviceId,
      quantity: quantities[index] ?? "",
      discount: discounts[index] ?? "",
    })),
  });
  if (!parsed.success) return { message: parsed.error.issues[0].message };
  const { customerId, items } = parsed.data;

  const customer = await db.user.findFirst({
    where: { id: customerId, role: "CUSTOMER", active: true },
    select: { firstName: true, lastName: true, nationalId: true },
  });
  if (!customer) return { message: "Ese cliente no está disponible." };

  const detail = await buildSaleLines(items);
  if ("error" in detail) return { message: detail.error };

  // Una escritura anidada es una sola transacción: venta y detalles, o nada.
  await db.sale.create({
    data: {
      cashierId: me.id,
      customerId,
      customerName: `${customer.firstName} ${customer.lastName ?? ""}`.trim(),
      customerNationalId: customer.nationalId,
      total: detail.total,
      items: { create: detail.lines },
    },
  });

  revalidatePath("/dashboard", "layout");
  return { ok: true };
}
