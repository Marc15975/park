import { z } from "zod";

const email = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Escribe un correo válido").max(254, "El correo es demasiado largo"));

const nombre = (campo: string) =>
  z
    .string()
    .trim()
    .min(1, `Escribe tu ${campo}`)
    .max(30, "Máximo 30 caracteres")
    .regex(/^[\p{L}\p{M}\s-]+$/u, "Solo letras, espacios y guiones");

export const password = z
  .string()
  .min(8, "Mínimo 8 caracteres")
  .max(128, "Máximo 128 caracteres");

export const esquemaLogin = z.object({
  email,
  password: z.string().min(1, "Escribe tu contraseña").max(128, "Máximo 128 caracteres"),
});

// El rol no está en el esquema: z.object descarta cualquier campo extra.
export const esquemaRegistro = z
  .object({
    nombre: nombre("nombre"),
    apellido: nombre("apellido"),
    email,
    password,
    confirmacion: z.string(),
  })
  .refine((datos) => datos.password === datos.confirmacion, {
    path: ["confirmacion"],
    message: "Las contraseñas no coinciden",
  });
