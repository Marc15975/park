import { PDFDocument, rgb, StandardFonts, type PDFFont } from "pdf-lib";
import type { Receipt } from "@/lib/data/sales";
import { formatDateTime, formatSaleNumber } from "./format";

const PAGE: [number, number] = [595, 842]; // A4
const LEFT = 50;
const RIGHT = 545;
const PURPLE = rgb(0.43, 0.23, 0.55);
// Posición derecha de cada columna numérica.
const COLUMNS = { quantity: 320, unitPrice: 395, discount: 465, subtotal: RIGHT };

export async function createReceiptPdf(sale: Receipt) {
  const pdf = await PDFDocument.create();
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const supported = new Set(regular.getCharacterSet());
  // Las fuentes estándar no tienen todos los caracteres: los demás se cambian por "?".
  const clean = (text: string) =>
    Array.from(text, (char) => (supported.has(char.codePointAt(0)!) ? char : "?")).join("");

  const page = pdf.addPage(PAGE);
  let y = 790;
  const write = (text: string, x: number, font: PDFFont = regular, size = 10) =>
    page.drawText(clean(text), { x, y, font, size });
  const writeRight = (text: string, right: number, font: PDFFont = regular) =>
    write(text, right - font.widthOfTextAtSize(clean(text), 10), font);
  const fit = (text: string, width: number) => {
    let result = clean(text);
    while (regular.widthOfTextAtSize(result, 10) > width) result = `${result.slice(0, -2)}…`;
    return result;
  };
  const line = () => page.drawLine({ start: { x: LEFT, y }, end: { x: RIGHT, y }, thickness: 0.5 });

  page.drawRectangle({ x: 0, y: PAGE[1] - 10, width: PAGE[0], height: 10, color: PURPLE });
  page.drawText("Monte Mayor", { x: LEFT, y, font: bold, size: 18, color: PURPLE });
  y -= 22;
  write(`Comprobante de venta N.º ${formatSaleNumber(sale.number)}`, LEFT, bold, 12);
  y -= 24;
  for (const detail of [
    `Fecha: ${formatDateTime(sale.date)}`,
    `Cliente: ${sale.customerName}`,
    `Carnet: ${sale.customerNationalId ?? "—"}`,
    sale.online ? "Compra en línea (pago simulado)" : `Atendido por: ${sale.cashierName}`,
  ]) {
    write(detail, LEFT);
    y -= 15;
  }

  y -= 15;
  write("Servicio", LEFT, bold);
  writeRight("Cant.", COLUMNS.quantity, bold);
  writeRight("Precio", COLUMNS.unitPrice, bold);
  writeRight("Desc. %", COLUMNS.discount, bold);
  writeRight("Subtotal", COLUMNS.subtotal, bold);
  y -= 6;
  line();
  // Con un máximo de 20 líneas, todo cabe en una página.
  for (const item of sale.items) {
    y -= 18;
    write(fit(item.serviceName, 220), LEFT);
    writeRight(String(item.quantity), COLUMNS.quantity);
    writeRight(item.unitPrice, COLUMNS.unitPrice);
    writeRight(item.discount, COLUMNS.discount);
    writeRight(item.subtotal, COLUMNS.subtotal);
  }
  y -= 10;
  line();
  y -= 20;
  writeRight(`Total: Bs ${sale.total}`, RIGHT, bold);
  y -= 40;
  write("Documento de prueba sin valor fiscal.", LEFT, regular, 9);

  return pdf.save();
}
