"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { limpiarIntentos, registrarIntento } from "@/lib/auth/rate-limit";
import { cifrarPassword, verificarPassword } from "@/lib/auth/password";
import { crearSesion } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { esquemaLogin, esquemaRegistro } from "@/lib/validation/auth";

export type Estado = {
  mensaje?: string;
  errores?: Record<string, string[] | undefined>;
  valores?: Record<string, string>;
};

const texto = (form: FormData, campo: string) => String(form.get(campo) ?? "");

// Se compara contra esto cuando el usuario no existe, para tardar lo mismo.
const hashFicticio = cifrarPassword("usuario-inexistente");

export async function iniciarSesion(_estado: Estado, form: FormData): Promise<Estado> {
  const valores = { email: texto(form, "email") };
  const datos = esquemaLogin.safeParse({ ...valores, password: texto(form, "password") });
  if (!datos.success) return { errores: z.flattenError(datos.error).fieldErrors, valores };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const clave = `${datos.data.email}|${ip}`;
  if (!(await registrarIntento(clave))) {
    return { mensaje: "Demasiados intentos. Espera un minuto.", valores };
  }

  const usuario = await db.user.findUnique({
    where: { email: datos.data.email },
    select: { id: true, passwordHash: true, activo: true },
  });
  const coincide = await verificarPassword(
    datos.data.password,
    usuario?.passwordHash ?? (await hashFicticio),
  );
  if (!usuario?.passwordHash || !usuario.activo || !coincide) {
    return { mensaje: "Correo o contraseña incorrectos.", valores };
  }

  await limpiarIntentos(clave);
  await crearSesion(usuario.id);
  redirect("/dashboard");
}

export async function registrar(_estado: Estado, form: FormData): Promise<Estado> {
  const valores = {
    nombre: texto(form, "nombre"),
    apellido: texto(form, "apellido"),
    email: texto(form, "email"),
  };
  const datos = esquemaRegistro.safeParse({
    ...valores,
    password: texto(form, "password"),
    confirmacion: texto(form, "confirmacion"),
  });
  if (!datos.success) return { errores: z.flattenError(datos.error).fieldErrors, valores };

  const { nombre, apellido, email, password } = datos.data;
  let usuarioId: number;
  try {
    const usuario = await db.user.create({
      // El registro público siempre crea un cliente.
      data: { nombre, apellido, email, passwordHash: await cifrarPassword(password), rol: "CLIENTE" },
      select: { id: true },
    });
    usuarioId = usuario.id;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { errores: { email: ["Ya existe una cuenta con ese correo"] }, valores };
    }
    throw error;
  }

  await crearSesion(usuarioId);
  redirect("/dashboard");
}
