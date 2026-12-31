import { z } from "zod";

export const email = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Escribe un correo válido").max(254, "El correo es demasiado largo"));

export const personName = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `Escribe el ${label}`)
    .max(30, "Máximo 30 caracteres")
    .regex(/^[\p{L}\p{M}\s-]+$/u, "Solo letras, espacios y guiones");

export const passwordSchema = z
  .string()
  .min(8, "Mínimo 8 caracteres")
  .max(128, "Máximo 128 caracteres");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Escribe tu contraseña").max(128, "Máximo 128 caracteres"),
});

// El rol no está en el esquema: z.object descarta cualquier campo extra.
export const registerSchema = z
  .object({
    firstName: personName("nombre"),
    lastName: personName("apellido"),
    email,
    password: passwordSchema,
    confirmation: z.string(),
  })
  .refine((data) => data.password === data.confirmation, {
    path: ["confirmation"],
    message: "Las contraseñas no coinciden",
  });
