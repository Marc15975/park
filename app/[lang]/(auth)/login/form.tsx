"use client";

import type { TextKey } from "@/lib/i18n/translate";
import { useT } from "@/lib/i18n/client";
import { useActionState, useState } from "react";
import { Lock, Mail } from "lucide-react";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { FieldError, FieldGroup } from "@/components/ui/field";
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from "@/lib/demo";
import type { FormState } from "@/lib/validation/form-state";
import { login } from "../actions";

export function LoginForm() {
  const t = useT();
  const [state, action, pending] = useActionState(login, {} as FormState);
  const [demo, setDemo] = useState("");
  return (
    <form action={action}>
      <FieldGroup>
      {state.message && (
        <FieldError>{state.message}</FieldError>
      )}
      <FormField
        // La clave cambia al elegir una cuenta de prueba, para rellenar los campos.
        key={`email-${demo}`}
        label={t("Correo")}
        icon={<Mail />}
        placeholder={t("tu@correo.com")}
        className="h-11"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={demo || state.values?.email}
        errors={state.errors?.email}
      />
      <FormField
        key={`password-${demo}`}
        defaultValue={demo ? DEMO_PASSWORD : undefined}
        label={t("Contraseña")}
        icon={<Lock />}
        className="h-11"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        errors={state.errors?.password}
      />
      <Button type="submit" size="lg" className="h-11" disabled={pending}>
        {pending ? t("Ingresando…") : t("Ingresar")}
      </Button>
      <div className="rounded-md border border-dashed p-4">
        <p className="text-sm font-medium">{t("Cuentas de prueba")}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {t("Elige una para rellenar el formulario. Contraseña:")} <code className="font-mono">{DEMO_PASSWORD}</code>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {DEMO_ACCOUNTS.map(({ email, label }) => (
            <Button key={email} variant="outline" size="sm" aria-pressed={demo === email} onClick={() => setDemo(email)}>
              {t(label as TextKey)}
            </Button>
          ))}
        </div>
      </div>
      </FieldGroup>
    </form>
  );
}
