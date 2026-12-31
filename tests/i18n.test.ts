import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { stripLocale, toLocale } from "../lib/i18n/config";
import { en } from "../lib/i18n/en";
import { translate } from "../lib/i18n/translate";

// Mensajes y nombres que llegan a `t()` como dato: TypeScript no puede comprobarlos.
const sources = readdirSync(".", { recursive: true, encoding: "utf8" })
  .map((file) => file.replaceAll("\\", "/"))
  .filter((file) => /^(app|lib)\//.test(file))
  .filter((file) => /(actions\.ts|lib\/validation\/.*\.ts|sale-lines\.ts|navigation\.ts|roles\.ts)$/.test(file));
const literals = sources.flatMap((file) =>
  [...readFileSync(join(".", file), "utf8").replace(/^\s*(\/\/|\/\*\*).*$/gm, "").matchAll(/"((?:[A-ZÁÉÍÓÚ¿]|cliente|cajero)[^"\n]* [^"\n]*|[A-ZÁÉÍÓÚ][a-záéíóúñ]+)"/g)]
    .map((match) => match[1])
    .filter((text) => !["Serializable"].includes(text)),
);

describe("idiomas", () => {
  it("todos los mensajes y nombres del menú tienen inglés", () => {
    expect(literals.length).toBeGreaterThan(80);
    expect([...new Set(literals)].filter((text) => !(text in en))).toEqual([]);
  });

  it("no hay traducciones vacías y conservan las mismas variables", () => {
    const vars = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
    for (const [es, value] of Object.entries(en)) {
      expect(value).not.toBe("");
      expect(vars(value)).toEqual(vars(es));
    }
  });

  it("traduce, rellena variables y deja en español lo desconocido", () => {
    expect(translate("en", "Hola, {name}", { name: "Ana" })).toBe("Hello, Ana");
    expect(translate("es", "Hola, {name}", { name: "Ana" })).toBe("Hola, Ana");
    expect(translate("en", "Montaña rusa")).toBe("Montaña rusa");
  });

  it("solo admite español e inglés", () => {
    expect(toLocale("en")).toBe("en");
    expect(toLocale("../x")).toBe("es");
    expect(stripLocale("/es")).toBe("/");
    expect(stripLocale("/en/catalog")).toBe("/catalog");
    expect(stripLocale("/entradas")).toBe("/entradas");
  });
});
