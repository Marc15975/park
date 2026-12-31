import { describe, expect, it } from "vitest";
import { detectImage } from "../lib/validation/image";
import { serviceSchema } from "../lib/validation/service";

const valid = { name: "Carrusel", description: "", price: "10.50", categoryId: "1" };

describe("servicios", () => {
  it("acepta coma decimal sin perder centavos", () => {
    expect(serviceSchema.parse({ ...valid, price: " 10,05 " }).price).toBe("10.05");
  });

  it.each(["0", "0.00", "-1", "10.555", "1e3", "abc", "", "123456789"])("rechaza el precio %j", (price) => {
    expect(serviceSchema.safeParse({ ...valid, price }).success).toBe(false);
  });

  it("exige una categoría", () => {
    expect(serviceSchema.safeParse({ ...valid, categoryId: "" }).success).toBe(false);
  });
});

describe("imágenes", () => {
  it("reconoce JPG, PNG y WEBP por su contenido", () => {
    expect(detectImage(Uint8Array.from([0xff, 0xd8, 0xff, 0xe0]))).toBe("jpg");
    expect(detectImage(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe("png");
    expect(detectImage(new TextEncoder().encode("RIFF0000WEBPVP8 "))).toBe("webp");
  });

  it.each(["<svg xmlns='http://www.w3.org/2000/svg'/>", "<html></html>", "RIFF0000WAVE", ""])(
    "rechaza %j",
    (content) => {
      expect(detectImage(new TextEncoder().encode(content))).toBeNull();
    },
  );
});
