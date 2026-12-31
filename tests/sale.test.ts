import { PDFDocument } from "pdf-lib";
import { describe, expect, it } from "vitest";
import { formatDateTime } from "../lib/format";
import { fromCents, subtotalCents, sumCents } from "../lib/money";
import { createReceiptPdf } from "../lib/receipt-pdf";
import { saleSchema } from "../lib/validation/sale";

const line = { serviceId: "1", quantity: "1", discount: "0" };
const sale = (change: object) => saleSchema.safeParse({ customerId: "1", items: [{ ...line, ...change }] });

describe("importes", () => {
  it.each([
    ["10.50", 3, "10", "28.35"],
    ["30.00", 2, "0", "60.00"],
    ["0.05", 1, "50", "0.03"], // la mitad sube
    ["19.99", 3, "33.33", "39.98"],
    ["25.00", 4, "100", "0.00"],
  ])("%s × %i con %s %% = %s", (price, quantity, discount, expected) => {
    expect(fromCents(subtotalCents(price, quantity, discount))).toBe(expected);
  });

  it("suma sin errores de coma flotante", () => {
    expect(fromCents(sumCents([BigInt(10), BigInt(20)]))).toBe("0.30");
  });
});

describe("venta", () => {
  it.each([{ quantity: "0" }, { quantity: "-1" }, { quantity: "1.5" }, { quantity: "1000" }, { discount: "101" }, { discount: "-5" }, { serviceId: "" }])(
    "rechaza %o",
    (change) => expect(sale(change).success).toBe(false),
  );

  it("exige al menos una línea y descarta importes enviados", () => {
    expect(saleSchema.safeParse({ customerId: "1", items: [] }).success).toBe(false);
    expect(sale({ unitPrice: "0.01" }).data?.items[0]).not.toHaveProperty("unitPrice");
  });
});

describe("comprobante", () => {
  it("usa la hora de La Paz", () => {
    expect(formatDateTime(new Date("2026-01-01T02:30:00Z"))).toMatch(/31\/12\/2025.*22:30/);
  });

  it("genera un PDF aunque haya caracteres que la fuente no tiene", async () => {
    const bytes = await createReceiptPdf({
      number: 1,
      date: new Date(),
      customerName: "Ñandú 🎢 漢字",
      customerNationalId: null,
      cashierName: "Cajero",
      online: false,
      verificationUrl: "http://localhost:3000/verify/00000000-0000-4000-8000-000000000000",
      total: "10.00",
      items: [{ id: 1, serviceName: "Entrada ".repeat(20), unitPrice: "10.00", quantity: 1, discount: "0.00", subtotal: "10.00" }],
    });
    expect((await PDFDocument.load(bytes)).getPageCount()).toBe(1);
  });
});
