import { describe, expect, it } from "vitest";
import { formatDay, todayInLaPaz } from "../lib/format";
import { shiftSchema, shiftStatus } from "../lib/validation/shift";

const shift = { userId: "1", serviceId: "2", startDate: "2026-03-10", endDate: "2026-03-10" };

describe("turnos", () => {
  it("acepta un turno de un solo día", () => {
    expect(shiftSchema.safeParse(shift).success).toBe(true);
  });

  it.each([
    { endDate: "2026-03-09" },
    { startDate: "2026-02-30" },
    { startDate: "" },
    { endDate: "9999-01-01" },
    { userId: "" },
    { serviceId: "0" },
  ])("rechaza %o", (change) => {
    expect(shiftSchema.safeParse({ ...shift, ...change }).success).toBe(false);
  });

  it.each([
    ["2026-03-09", "upcoming"],
    ["2026-03-10", "current"],
    ["2026-03-12", "current"],
    ["2026-03-13", "finished"],
  ])("el %s está %s", (today, expected) => {
    expect(shiftStatus("2026-03-10", "2026-03-12", today)).toBe(expected);
  });

  it("el día cambia a medianoche de La Paz", () => {
    expect(todayInLaPaz(new Date("2026-03-10T03:59:00Z"))).toBe("2026-03-09");
    expect(todayInLaPaz(new Date("2026-03-10T04:00:00Z"))).toBe("2026-03-10");
    expect(formatDay("2026-03-10")).toBe("10/03/2026");
  });
});
