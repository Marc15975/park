import "server-only";
import { requireAccess } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { rangeToDates, type Range } from "@/lib/validation/report";

const LIMIT = 500;
const fullName = (user: { firstName: string; lastName: string | null }) =>
  `${user.firstName} ${user.lastName ?? ""}`.trim();

export async function getSalesReport(range: Range) {
  await requireAccess("/dashboard/admin");
  const date = rangeToDates(range);

  // Los totales los suma la base sobre todo el periodo; la lista muestra las últimas.
  const [totals, byService, byCashier, sales] = await Promise.all([
    db.sale.aggregate({ where: { date }, _count: true, _sum: { total: true } }),
    db.saleItem.groupBy({
      by: ["serviceName"],
      where: { sale: { date } },
      _sum: { quantity: true, subtotal: true },
      orderBy: { _sum: { subtotal: "desc" } },
    }),
    db.sale.groupBy({
      by: ["cashierId"],
      where: { date },
      _count: true,
      _sum: { total: true },
      orderBy: { _sum: { total: "desc" } },
    }),
    db.sale.findMany({
      where: { date },
      orderBy: { number: "desc" },
      take: LIMIT,
      select: { number: true, date: true, customerName: true, total: true },
    }),
  ]);
  const cashiers = await db.user.findMany({
    where: { id: { in: byCashier.flatMap((row) => row.cashierId ?? []) } },
    select: { id: true, firstName: true, lastName: true },
  });
  const names = new Map(cashiers.map((user) => [user.id, fullName(user)]));

  return {
    count: totals._count,
    total: totals._sum.total?.toFixed(2) ?? "0.00",
    byService: byService.map((row) => ({
      name: row.serviceName,
      quantity: row._sum.quantity ?? 0,
      total: row._sum.subtotal?.toFixed(2) ?? "0.00",
    })),
    byCashier: byCashier.map((row) => ({
      id: row.cashierId ?? 0,
      name: row.cashierId === null ? "En línea" : (names.get(row.cashierId) ?? "—"),
      count: row._count,
      total: row._sum.total?.toFixed(2) ?? "0.00",
    })),
    sales: sales.map((sale) => ({ ...sale, total: sale.total.toFixed(2) })),
    truncated: totals._count > LIMIT,
  };
}

/** Todas las líneas vendidas en el periodo, para exportar. */
export async function listSaleLines(range: Range) {
  await requireAccess("/dashboard/admin");
  const items = await db.saleItem.findMany({
    where: { sale: { date: rangeToDates(range) } },
    orderBy: [{ saleNumber: "asc" }, { id: "asc" }],
    include: {
      sale: { include: { cashier: { select: { firstName: true, lastName: true } } } },
    },
  });
  return items.map((item) => ({
    number: item.saleNumber,
    date: item.sale.date,
    customerName: item.sale.customerName,
    customerNationalId: item.sale.customerNationalId ?? "",
    cashierName: item.sale.cashier ? fullName(item.sale.cashier) : "En línea",
    serviceName: item.serviceName,
    unitPrice: item.unitPrice.toFixed(2),
    quantity: item.quantity,
    discount: item.discount.toFixed(2),
    subtotal: item.subtotal.toFixed(2),
  }));
}
