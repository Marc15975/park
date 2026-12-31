import "server-only";
import { notFound } from "next/navigation";
import type { Prisma } from "@/generated/prisma/client";
import { requireAccess, requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { verificationUrl } from "@/lib/qr";
import { idSchema } from "@/lib/validation/category";

const LIMIT = 100;

async function findSales(where: Prisma.SaleWhereInput) {
  const sales = await db.sale.findMany({
    where,
    orderBy: { number: "desc" },
    take: LIMIT,
    select: { number: true, date: true, customerName: true, total: true },
  });
  return sales.map((sale) => ({ ...sale, total: sale.total.toFixed(2) }));
}

/** El cajero ve las ventas que registró; el administrador, todas. */
export async function listCashierSales() {
  const me = await requireAccess("/dashboard/cashier");
  return findSales(me.role === "ADMIN" ? {} : { cashierId: me.id });
}

export async function listMyPurchases() {
  const me = await requireAccess("/dashboard/my-purchases");
  return findSales({ customerId: me.id });
}

/** Clientes y servicios que se pueden elegir al vender. */
export async function getSaleOptions() {
  await requireAccess("/dashboard/cashier");
  const [customers, services] = await Promise.all([
    db.user.findMany({
      where: { role: "CUSTOMER", active: true },
      orderBy: [{ firstName: "asc" }, { lastName: "asc" }],
      select: { id: true, firstName: true, lastName: true, nationalId: true },
    }),
    db.service.findMany({
      where: { active: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true, price: true },
    }),
  ]);
  return {
    customers: customers.map(({ id, firstName, lastName, nationalId }) => ({
      id,
      label: [`${firstName} ${lastName ?? ""}`.trim(), nationalId].filter(Boolean).join(" · "),
    })),
    services: services.map((service) => ({ ...service, price: service.price.toFixed(2) })),
  };
}

/** Comprobante. Quien no tiene permiso recibe lo mismo que si no existiera. */
export async function findReceipt(rawNumber: string) {
  const me = await requireUser();
  const number = idSchema.safeParse(rawNumber);
  if (!number.success) notFound();

  const sale = await db.sale.findFirst({
    where: {
      number: number.data,
      ...(me.role === "CUSTOMER" && { customerId: me.id }),
      ...(me.role === "CASHIER" && { cashierId: me.id }),
    },
    include: {
      cashier: { select: { firstName: true, lastName: true } },
      items: { orderBy: { id: "asc" } },
    },
  });
  if (!sale) notFound();

  return {
    number: sale.number,
    date: sale.date,
    customerName: sale.customerName,
    customerNationalId: sale.customerNationalId,
    online: sale.channel === "ONLINE",
    cashierName: sale.cashier
      ? `${sale.cashier.firstName} ${sale.cashier.lastName ?? ""}`.trim()
      : "Compra en línea",
    total: sale.total.toFixed(2),
    verificationUrl: verificationUrl(sale.verificationCode),
    items: sale.items.map((item) => ({
      id: item.id,
      serviceName: item.serviceName,
      unitPrice: item.unitPrice.toFixed(2),
      quantity: item.quantity,
      discount: item.discount.toFixed(2),
      subtotal: item.subtotal.toFixed(2),
    })),
  };
}

export type Receipt = Awaited<ReturnType<typeof findReceipt>>;
