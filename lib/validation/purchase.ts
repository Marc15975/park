import { z } from "zod";
import { idSchema } from "./category";
import { MAX_LINES, MAX_QUANTITY } from "./sale";

/** Del navegador llegan servicios y cantidades. Sin descuentos ni precios. */
export const purchaseSchema = z.object({
  items: z
    .array(
      z.object({
        serviceId: idSchema,
        quantity: z.coerce.number().int().min(1).max(MAX_QUANTITY),
      }),
    )
    .min(1, "Elige al menos un servicio")
    .max(MAX_LINES, `Máximo ${MAX_LINES} servicios por compra`)
    .refine(
      (items) => new Set(items.map((item) => item.serviceId)).size === items.length,
      "Hay un servicio repetido",
    ),
  /** El total que vio el cliente. Solo se compara: el que vale lo calcula el servidor. */
  expectedTotal: z.string(),
});
