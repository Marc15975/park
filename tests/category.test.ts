import { describe, expect, it } from "vitest";
import { categorySchema, idSchema } from "../lib/validation/category";

describe("categorías", () => {
  it("recorta espacios y guarda la descripción vacía como null", () => {
    expect(categorySchema.parse({ name: "  Entradas ", description: "   " })).toEqual({
      name: "Entradas",
      description: null,
    });
  });

  it.each([
    { name: "   ", description: "" },
    { name: "a".repeat(51), description: "" },
    { name: "Ok", description: "a".repeat(201) },
  ])("rechaza %o", (input) => {
    expect(categorySchema.safeParse(input).success).toBe(false);
  });

  it.each(["0", "-1", "1.5", "abc", "99999999999"])("rechaza el id %s", (id) => {
    expect(idSchema.safeParse(id).success).toBe(false);
  });
});
