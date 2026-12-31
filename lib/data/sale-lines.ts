import "server-only";
import { db } from "@/lib/db";
import { fromCents, subtotalCents, sumCents, toCents } from "@/lib/money";

const MAX_TOTAL = toCents("9999999999.99");
type Item = { serviceId: number; quantity: number; discount: string };

/** Arma el detalle de una venta con los precios de la base. */
export async function buildSaleLines(items: Item[]) {
  const services = await db.service.findMany({
    where: { id: { in: items.map((item) => item.serviceId) }, active: true },
    select: { id: true, name: true, price: true },
  });
  const byId = new Map(services.map((service) => [service.id, service]));

  const lines = [];
  for (const item of items) {
    const service = byId.get(item.serviceId);
    if (!service) return { error: "Uno de los servicios ya no está disponible." };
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
  if (total > MAX_TOTAL) return { error: "El total es demasiado grande." };

  return {
    total: fromCents(total),
    lines: lines.map((line) => ({ ...line, subtotal: fromCents(line.subtotal) })),
  };
}
