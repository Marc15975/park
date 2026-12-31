"use client";

import { useActionState } from "react";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import type { FormState } from "@/lib/validation/form-state";
import { register } from "../actions";

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, {} as FormState);
  const { errors, values } = state;
  return (
    <form action={action}>
      <FieldGroup>
      <FormField label="Nombre" name="firstName" autoComplete="given-name" required maxLength={30} defaultValue={values?.firstName} errors={errors?.firstName} />
      <FormField label="Apellido" name="lastName" autoComplete="family-name" required maxLength={30} defaultValue={values?.lastName} errors={errors?.lastName} />
      <FormField label="Correo" name="email" type="email" autoComplete="email" required defaultValue={values?.email} errors={errors?.email} />
      <FormField label="Contraseña" name="password" type="password" autoComplete="new-password" required minLength={8} errors={errors?.password} />
      <FormField label="Repite la contraseña" name="confirmation" type="password" autoComplete="new-password" required errors={errors?.confirmation} />
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Creando cuenta…" : "Crear cuenta"}
      </Button>
      </FieldGroup>
    </form>
  );
}
