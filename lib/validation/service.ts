import { z } from "zod";
import { idSchema } from "./category";

export const serviceSchema = z.object({
  name: z.string().trim().min(1, "Escribe el nombre").max(60, "Máximo 60 caracteres"),
  description: z
    .string()
    .trim()
    .max(200, "Máximo 200 caracteres")
    .transform((value) => value || null),
  // Se valida como texto para no perder centavos al convertir a número.
  price: z
    .string()
    .trim()
    .transform((value) => value.replace(",", "."))
    .pipe(
      z
        .string()
        .regex(/^\d{1,8}(\.\d{1,2})?$/, "Escribe un precio con dos decimales como máximo")
        .refine((value) => Number(value) > 0, "El precio debe ser mayor que 0"),
    ),
  categoryId: idSchema.catch(0).refine((id) => id > 0, "Elige una categoría"),
});
