"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { clearAttempts, registerAttempt } from "@/lib/auth/rate-limit";
import { createSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { loginSchema, registerSchema } from "@/lib/validation/auth";

export type FormState = {
  message?: string;
  errors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
};

const text = (form: FormData, field: string) => String(form.get(field) ?? "");

// Se compara contra esto cuando el usuario no existe, para tardar lo mismo.
const dummyHash = hashPassword("usuario-inexistente");

export async function login(_state: FormState, form: FormData): Promise<FormState> {
  const values = { email: text(form, "email") };
  const parsed = loginSchema.safeParse({ ...values, password: text(form, "password") });
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors, values };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const key = `${parsed.data.email}|${ip}`;
  if (!(await registerAttempt(key))) {
    return { message: "Demasiados intentos. Espera un minuto.", values };
  }

  const user = await db.user.findUnique({
    where: { email: parsed.data.email },
    select: { id: true, passwordHash: true, active: true },
  });
  const matches = await verifyPassword(parsed.data.password, user?.passwordHash ?? (await dummyHash));
  if (!user?.passwordHash || !user.active || !matches) {
    return { message: "Correo o contraseña incorrectos.", values };
  }

  await clearAttempts(key);
  await createSession(user.id);
  redirect("/dashboard");
}

export async function register(_state: FormState, form: FormData): Promise<FormState> {
  const values = {
    firstName: text(form, "firstName"),
    lastName: text(form, "lastName"),
    email: text(form, "email"),
  };
  const parsed = registerSchema.safeParse({
    ...values,
    password: text(form, "password"),
    confirmation: text(form, "confirmation"),
  });
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors, values };

  const { firstName, lastName, email, password } = parsed.data;
  let userId: number;
  try {
    const user = await db.user.create({
      // El registro público siempre crea un cliente.
      data: { firstName, lastName, email, passwordHash: await hashPassword(password), role: "CUSTOMER" },
      select: { id: true },
    });
    userId = user.id;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { errors: { email: ["Ya existe una cuenta con ese correo"] }, values };
    }
    throw error;
  }

  await createSession(userId);
  redirect("/dashboard");
}
