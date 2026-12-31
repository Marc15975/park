import { z } from "zod";
import { email, passwordSchema, personName } from "./auth";

/** Campo opcional: vacío se guarda como null. */
const optional = <T extends z.ZodType<string, string>>(schema: T) =>
  z
    .string()
    .trim()
    .transform((value) => value || null)
    .pipe(schema.nullable());

const nationalId = z.string().regex(/^[0-9A-Za-z-]{4,15}$/, "Entre 4 y 15 letras, números o guiones");
const phone = z.string().regex(/^\+?[0-9 ]{7,15}$/, "Entre 7 y 15 dígitos");
const birthDate = z.iso
  .date("Fecha no válida")
  .refine((value) => value >= "1900-01-01" && value <= new Date().toISOString().slice(0, 10), "Fecha no válida");

export const personSchema = z.object({
  firstName: personName("nombre"),
  lastName: personName("apellido"),
  nationalId: optional(nationalId),
  phone: optional(phone),
  birthDate: optional(birthDate).transform((value) => (value ? new Date(value) : null)),
});

/** Vacía significa «no cambiar». */
const newPassword = z
  .string()
  .transform((value) => value || undefined)
  .pipe(passwordSchema.optional());

export const staffSchema = personSchema.extend({
  email,
  role: z.enum(["ADMIN", "CASHIER"], "Elige un rol"),
  password: newPassword,
});

export const customerSchema = personSchema.extend({
  email: optional(email),
  password: newPassword,
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Escribe tu contraseña actual").max(128),
    password: passwordSchema,
    confirmation: z.string(),
  })
  .refine((data) => data.password === data.confirmation, {
    path: ["confirmation"],
    message: "Las contraseñas no coinciden",
  });
