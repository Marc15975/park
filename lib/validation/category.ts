import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().trim().min(1, "Escribe el nombre").max(50, "Máximo 50 caracteres"),
  description: z
    .string()
    .trim()
    .max(200, "Máximo 200 caracteres")
    .transform((value) => value || null),
});

export const idSchema = z.coerce.number().int().positive().max(2147483647);
