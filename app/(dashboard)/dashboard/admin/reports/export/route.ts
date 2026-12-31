import { getRequestLocale } from "@/lib/i18n/server";
import { translator } from "@/lib/i18n/translate";
import type { NextRequest } from "next/server";
import { csvAmount, toCsv } from "@/lib/csv";
import { listSaleLines } from "@/lib/data/reports";
import { formatDateTime, formatSaleNumber, todayInLaPaz } from "@/lib/format";
import { parseRange } from "@/lib/validation/report";

// `listSaleLines` comprueba que quien pide sea administrador.
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const { range, error } = parseRange(
    { from: params.get("from"), to: params.get("to") },
    todayInLaPaz(),
  );
  const lines = await listSaleLines(range);
  if (error) return new Response(error, { status: 400 });

  const t = translator(await getRequestLocale());
  const csv = toCsv([
    [t("N.º"), t("Fecha"), t("Cliente"), t("Carnet"), t("Cajero"), t("Servicio"), t("Precio"), t("Cantidad"), t("Descuento %"), t("Subtotal")],
    ...lines.map((line) => [
      formatSaleNumber(line.number),
      formatDateTime(line.date),
      line.customerName,
      line.customerNationalId,
      line.cashierName === "En línea" ? t("En línea") : line.cashierName,
      line.serviceName,
      csvAmount(line.unitPrice),
      String(line.quantity),
      csvAmount(line.discount),
      csvAmount(line.subtotal),
    ]),
  ]);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="ventas-${range.from}-a-${range.to}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
