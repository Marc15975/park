import { z } from "zod";

const MAX_DAYS = 366;
const day = z.iso.date();

const rangeSchema = z
  .object({ from: day, to: day })
  .refine((range) => range.to >= range.from, "La fecha final no puede ser anterior a la inicial")
  .refine(
    (range) => (Date.parse(range.to) - Date.parse(range.from)) / 86_400_000 < MAX_DAYS,
    "El periodo no puede pasar de un año",
  );

export type Range = { from: string; to: string };

/** Sin fechas, el mes en curso. Con fechas no válidas, el mes en curso y un aviso. */
export function parseRange(input: { from?: unknown; to?: unknown }, today: string) {
  const month: Range = { from: `${today.slice(0, 8)}01`, to: today };
  if (!input.from && !input.to) return { range: month };
  const parsed = rangeSchema.safeParse(input);
  if (parsed.success) return { range: parsed.data };
  const message = parsed.error.issues[0];
  return { range: month, error: message.code === "custom" ? message.message : "Fecha no válida" };
}

/** Desde las 00:00 del primer día hasta las 00:00 del siguiente al último, en La Paz (UTC−4, sin horario de verano). */
export function rangeToDates({ from, to }: Range) {
  const start = new Date(`${from}T00:00:00-04:00`);
  const end = new Date(new Date(`${to}T00:00:00-04:00`).getTime() + 86_400_000);
  return { gte: start, lt: end };
}
