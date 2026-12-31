"use client";

import { useActionState } from "react";
import { Lock, Mail, User } from "lucide-react";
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
      <div className="grid gap-5 sm:grid-cols-2">
      <FormField icon={<User />} className="h-11" label="Nombre" name="firstName" autoComplete="given-name" required maxLength={30} defaultValue={values?.firstName} errors={errors?.firstName} />
      <FormField className="h-11" label="Apellido" name="lastName" autoComplete="family-name" required maxLength={30} defaultValue={values?.lastName} errors={errors?.lastName} />
      </div>
      <FormField icon={<Mail />} className="h-11" placeholder="tu@correo.com" label="Correo" name="email" type="email" autoComplete="email" required defaultValue={values?.email} errors={errors?.email} />
      <div className="grid gap-5 sm:grid-cols-2">
      <FormField icon={<Lock />} className="h-11" label="Contraseña" name="password" type="password" autoComplete="new-password" required minLength={8} errors={errors?.password} />
      <FormField className="h-11" label="Repite la contraseña" name="confirmation" type="password" autoComplete="new-password" required errors={errors?.confirmation} />
      </div>
      <p className="-mt-2 text-xs text-muted-foreground">La contraseña debe tener 8 caracteres como mínimo.</p>
      <Button type="submit" size="lg" className="h-11" disabled={pending}>
        {pending ? "Creando cuenta…" : "Crear cuenta"}
      </Button>
      </FieldGroup>
    </form>
  );
}
