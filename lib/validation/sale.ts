import { z } from "zod";
import { idSchema } from "./category";

export const MAX_LINES = 20;
export const MAX_QUANTITY = 999;

const quantity = z
  .string()
  .trim()
  .regex(/^\d+$/, "La cantidad debe ser un número entero")
  .transform(Number)
  .refine((value) => value >= 1 && value <= MAX_QUANTITY, `La cantidad va de 1 a ${MAX_QUANTITY}`);

const discount = z
  .string()
  .trim()
  .transform((value) => value.replace(",", ".") || "0")
  .pipe(
    z
      .string()
      .regex(/^\d{1,3}(\.\d{1,2})?$/, "El descuento va de 0 a 100")
      .refine((value) => Number(value) <= 100, "El descuento va de 0 a 100"),
  );

export const saleSchema = z.object({
  customerId: idSchema.catch(0).refine((id) => id > 0, "Elige un cliente"),
  items: z
    .array(
      z.object({
        serviceId: idSchema.catch(0).refine((id) => id > 0, "Elige el servicio de cada línea"),
        quantity,
        discount,
      }),
    )
    .min(1, "Agrega al menos un servicio")
    .max(MAX_LINES, `Máximo ${MAX_LINES} líneas`),
});
