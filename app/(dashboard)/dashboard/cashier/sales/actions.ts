"use server";

import { revalidatePath } from "next/cache";
import { requireAccess } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { fromCents, subtotalCents, sumCents, toCents } from "@/lib/money";
import type { FormState } from "@/lib/validation/form-state";
import { saleSchema } from "@/lib/validation/sale";

const MAX_TOTAL = toCents("9999999999.99");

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

  const [customer, services] = await Promise.all([
    db.user.findFirst({
      where: { id: customerId, role: "CUSTOMER", active: true },
      select: { firstName: true, lastName: true, nationalId: true },
    }),
    db.service.findMany({
      where: { id: { in: items.map((item) => item.serviceId) }, active: true },
      select: { id: true, name: true, price: true },
    }),
  ]);
  if (!customer) return { message: "Ese cliente no está disponible." };

  const byId = new Map(services.map((service) => [service.id, service]));
  const lines = [];
  for (const item of items) {
    const service = byId.get(item.serviceId);
    if (!service) return { message: "Uno de los servicios ya no está disponible." };
    const price = service.price.toFixed(2);
    lines.push({
      serviceId: service.id,
      serviceName: service.name,
      unitPrice: price,
      quantity: item.quantity,
      discount: item.discount,
      subtotal: subtotalCents(price, item.quantity, item.discount),
    });
  }
  const total = sumCents(lines.map((line) => line.subtotal));
  if (total > MAX_TOTAL) return { message: "El total es demasiado grande." };

  // Una escritura anidada es una sola transacción: venta y detalles, o nada.
  await db.sale.create({
    data: {
      cashierId: me.id,
      customerId,
      customerName: `${customer.firstName} ${customer.lastName ?? ""}`.trim(),
      customerNationalId: customer.nationalId,
      total: fromCents(total),
      items: { create: lines.map((line) => ({ ...line, subtotal: fromCents(line.subtotal) })) },
    },
  });

  revalidatePath("/dashboard", "layout");
  return { ok: true };
}
