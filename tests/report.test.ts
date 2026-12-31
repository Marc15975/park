import { describe, expect, it } from "vitest";
import { csvAmount, toCsv } from "../lib/csv";
import { parseRange, rangeToDates } from "../lib/validation/report";

const today = "2026-03-15";

describe("periodo", () => {
  it("por defecto es el mes en curso", () => {
    expect(parseRange({}, today).range).toEqual({ from: "2026-03-01", to: today });
  });

  it.each([
    { from: "2026-03-10", to: "2026-03-09" },
    { from: "2024-01-01", to: "2026-01-01" },
    { from: "ayer", to: "2026-01-01" },
    { from: "2026-01-01" },
    { from: ["2026-01-01", "2026-01-02"], to: "2026-01-03" },
  ])("avisa con %o", (input) => {
    expect(parseRange(input, today).error).toBeTruthy();
  });

  it("incluye los dos días completos en hora de La Paz", () => {
    const { gte, lt } = rangeToDates({ from: "2026-03-01", to: "2026-03-01" });
    expect(gte.toISOString()).toBe("2026-03-01T04:00:00.000Z");
    expect(lt.toISOString()).toBe("2026-03-02T04:00:00.000Z");
  });
});

describe("CSV", () => {
  it("escapa separadores y comillas", () => {
    expect(toCsv([["a;b", 'dice "hola"', "x\ny"]])).toBe('\uFEFF"a;b";"dice ""hola""";"x\ny"\r\n');
  });

  it.each(["=1+1", "+591", "-2", "@cmd"])("neutraliza la fórmula %s", (value) => {
    expect(toCsv([[value]])).toContain(`'${value}`);
  });

  it("usa coma decimal", () => {
    expect(csvAmount("10.50")).toBe("10,50");
  });
});
