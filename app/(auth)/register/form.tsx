"use client";

import { useActionState } from "react";
import { Field } from "@/components/field";
import type { FormState } from "@/lib/validation/form-state";
import { register } from "../actions";

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, {} as FormState);
  const { errors, values } = state;
  return (
    <form action={action} className="flex flex-col gap-4">
      <Field label="Nombre" name="firstName" autoComplete="given-name" required maxLength={30} defaultValue={values?.firstName} errors={errors?.firstName} />
      <Field label="Apellido" name="lastName" autoComplete="family-name" required maxLength={30} defaultValue={values?.lastName} errors={errors?.lastName} />
      <Field label="Correo" name="email" type="email" autoComplete="email" required defaultValue={values?.email} errors={errors?.email} />
      <Field label="Contraseña" name="password" type="password" autoComplete="new-password" required minLength={8} errors={errors?.password} />
      <Field label="Repite la contraseña" name="confirmation" type="password" autoComplete="new-password" required errors={errors?.confirmation} />
      <button
        disabled={pending}
        className="rounded-md bg-foreground px-4 py-2 text-background disabled:opacity-50"
      >
        {pending ? "Creando cuenta…" : "Crear cuenta"}
      </button>
    </form>
  );
}
