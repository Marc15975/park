import type { Locale } from "./i18n/config";
import { translator } from "./i18n/translate";
import { PDFDocument, rgb, StandardFonts, type PDFFont } from "pdf-lib";
import type { Receipt } from "@/lib/data/sales";
import { formatDateTime, formatSaleNumber } from "./format";
import { qrDataUrl } from "./qr";

const WIDTH = 227; // Rollo de 80 mm
const MARGIN = 14;
const RIGHT = WIDTH - MARGIN;
const QR_SIZE = 110;
const PURPLE = rgb(0.43, 0.23, 0.55);

export async function createReceiptPdf(sale: Receipt, locale: Locale = "es") {
  const t = translator(locale);
  const pdf = await PDFDocument.create();
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const supported = new Set(regular.getCharacterSet());
  // Las fuentes estándar no tienen todos los caracteres: los demás se cambian por "?".
  const clean = (text: string) =>
    Array.from(text, (char) => (supported.has(char.codePointAt(0)!) ? char : "?")).join("");
  const fit = (text: string, width: number, font: PDFFont = regular) => {
    let result = clean(text);
    while (font.widthOfTextAtSize(result, 9) > width) result = `${result.slice(0, -2)}…`;
    return result;
  };

  // El largo del ticket depende de las líneas: cada una ocupa dos renglones.
  const height = 225 + QR_SIZE + sale.items.length * 26;
  const page = pdf.addPage([WIDTH, height]);
  let y = height - 30;

  const write = (text: string, x: number, font: PDFFont = regular, size = 9) =>
    page.drawText(clean(text), { x, y, font, size });
  const right = (text: string, font: PDFFont = regular, size = 9) =>
    write(text, RIGHT - font.widthOfTextAtSize(clean(text), size), font, size);
  const center = (text: string, font: PDFFont = regular, size = 9) =>
    write(text, (WIDTH - font.widthOfTextAtSize(clean(text), size)) / 2, font, size);
  const separator = () =>
    page.drawLine({ start: { x: MARGIN, y }, end: { x: RIGHT, y }, thickness: 0.5, dashArray: [3, 2] });

  page.drawRectangle({ x: 0, y: height - 6, width: WIDTH, height: 6, color: PURPLE });
  center("Monte Mayor", bold, 16);
  y -= 16;
  center(t("Comprobante de venta"), regular, 10);
  y -= 14;
  center(`${t("N.º")} ${formatSaleNumber(sale.number)}`, bold, 11);
  y -= 20;
  for (const detail of [
    `${t("Fecha")}: ${formatDateTime(sale.date)}`,
    `${t("Cliente")}: ${sale.customerName}`,
    `${t("Carnet")}: ${sale.customerNationalId ?? "—"}`,
    sale.online ? t("Compra en línea (pago simulado)") : `${t("Atendido por")}: ${sale.cashierName}`,
  ]) {
    write(fit(detail, RIGHT - MARGIN), MARGIN);
    y -= 13;
  }
  separator();

  for (const item of sale.items) {
    y -= 13;
    write(fit(item.serviceName, RIGHT - MARGIN, bold), MARGIN, bold);
    y -= 13;
    const discount = Number(item.discount) > 0 ? `  (${t("desc.")} ${item.discount}%)` : "";
    write(`${item.quantity} x ${item.unitPrice}${discount}`, MARGIN);
    right(item.subtotal);
  }
  y -= 8;
  separator();
  y -= 18;
  write(t("TOTAL"), MARGIN, bold, 12);
  right(`Bs ${sale.total}`, bold, 12);

  const qr = await pdf.embedPng(await qrDataUrl(sale.verificationUrl));
  y -= QR_SIZE + 14;
  page.drawImage(qr, { x: (WIDTH - QR_SIZE) / 2, y, width: QR_SIZE, height: QR_SIZE });
  y -= 10;
  center(t("Escanea para verificar"));
  y -= 20;
  center(t("Documento de prueba sin valor fiscal."), regular, 8);

  return pdf.save();
}
