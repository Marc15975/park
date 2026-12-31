import { z } from "zod";
import { idSchema } from "./category";

const day = z.iso
  .date("Fecha no válida")
  .refine((value) => value >= "2000-01-01" && value <= "2100-12-31", "Fecha no válida");

export const shiftSchema = z
  .object({
    userId: idSchema.catch(0).refine((id) => id > 0, "Elige una persona"),
    serviceId: idSchema.catch(0).refine((id) => id > 0, "Elige un servicio"),
    startDate: day,
    endDate: day,
  })
  .refine((shift) => shift.endDate >= shift.startDate, {
    path: ["endDate"],
    message: "No puede ser anterior a la fecha de inicio",
  });

export type ShiftStatus = "upcoming" | "current" | "finished";

/** Los dos extremos están incluidos. */
export function shiftStatus(startDate: string, endDate: string, today: string): ShiftStatus {
  if (today < startDate) return "upcoming";
  return today > endDate ? "finished" : "current";
}
