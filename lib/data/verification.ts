import "server-only";
import { z } from "zod";
import { db } from "@/lib/db";

/**
 * Consulta pública, sin sesión: quien tiene el código del QR puede ver la venta.
 * Solo devuelve lo necesario para comprobarla, nada del cliente ni del cajero.
 */
export async function findPublicSale(rawCode: string) {
  const code = z.uuid().safeParse(rawCode);
  if (!code.success) return null;

  const sale = await db.sale.findUnique({
    where: { verificationCode: code.data },
    select: {
      number: true,
      date: true,
      total: true,
      items: { orderBy: { id: "asc" }, select: { id: true, serviceName: true, quantity: true, subtotal: true } },
    },
  });
  return (
    sale && {
      ...sale,
      total: sale.total.toFixed(2),
      items: sale.items.map((item) => ({ ...item, subtotal: item.subtotal.toFixed(2) })),
    }
  );
}
