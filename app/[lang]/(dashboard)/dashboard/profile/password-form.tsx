"use client";

import { useT } from "@/lib/i18n/client";
import { FormField } from "@/components/form-field";
import { FormActions } from "@/components/modals/form-actions";
import { useModalAction } from "@/components/modals/use-modal-action";
import { FieldError, FieldGroup } from "@/components/ui/field";
import { changePassword } from "./actions";

export function PasswordForm() {
  const t = useT();
  const [state, action, pending] = useModalAction(changePassword);
  return (
    <form action={action}>
      <FieldGroup>
        {state.message && <FieldError>{state.message}</FieldError>}
        <FormField label={t("Contraseña actual")} name="currentPassword" type="password" autoComplete="current-password" required errors={state.errors?.currentPassword} />
        <FormField label={t("Contraseña nueva")} name="password" type="password" autoComplete="new-password" required minLength={8} errors={state.errors?.password} />
        <FormField label={t("Repite la contraseña nueva")} name="confirmation" type="password" autoComplete="new-password" required errors={state.errors?.confirmation} />
        <FormActions pending={pending} />
      </FieldGroup>
    </form>
  );
}
