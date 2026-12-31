"use client";

import { useActionState } from "react";
import { Lock, Mail } from "lucide-react";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { FieldError, FieldGroup } from "@/components/ui/field";
import type { FormState } from "@/lib/validation/form-state";
import { login } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {} as FormState);
  return (
    <form action={action}>
      <FieldGroup>
      {state.message && (
        <FieldError>{state.message}</FieldError>
      )}
      <FormField
        label="Correo"
        icon={<Mail />}
        placeholder="tu@correo.com"
        className="h-11"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        errors={state.errors?.email}
      />
      <FormField
        label="Contraseña"
        icon={<Lock />}
        className="h-11"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        errors={state.errors?.password}
      />
      <Button type="submit" size="lg" className="h-11" disabled={pending}>
        {pending ? "Ingresando…" : "Ingresar"}
      </Button>
      </FieldGroup>
    </form>
  );
}
