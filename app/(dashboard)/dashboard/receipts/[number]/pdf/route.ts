import { getRequestLocale } from "@/lib/i18n/server";
import { findReceipt } from "@/lib/data/sales";
import { formatSaleNumber } from "@/lib/format";
import { createReceiptPdf } from "@/lib/receipt-pdf";

// `findReceipt` comprueba la sesión y que la venta sea visible para quien la pide.
export async function GET(_request: Request, { params }: RouteContext<"/dashboard/receipts/[number]/pdf">) {
  const sale = await findReceipt((await params).number);
  const pdf = await createReceiptPdf(sale, await getRequestLocale());
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="comprobante-${formatSaleNumber(sale.number)}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
