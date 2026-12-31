import { describe, expect, it } from "vitest";
import { paginate } from "../lib/search";

const rows = ["Montaña rusa", "Carrusel", "Categoría niño", "Tren"].map((search) => ({ search }));

describe("tabla", () => {
  it("busca sin importar tildes ni mayúsculas", () => {
    expect(paginate(rows, "  MONTANA ", 1, 10).rows).toEqual([rows[0]]);
    expect(paginate(rows, "categoria", 1, 10).total).toBe(1);
  });

  it("reparte en páginas y ajusta una página fuera de rango", () => {
    expect(paginate(rows, "", 2, 3)).toMatchObject({ rows: [rows[3]], page: 2, pages: 2, total: 4 });
    expect(paginate(rows, "", 9, 3).page).toBe(2);
    expect(paginate(rows, "nada", 3, 3)).toMatchObject({ rows: [], page: 1, pages: 1, total: 0 });
  });
});
