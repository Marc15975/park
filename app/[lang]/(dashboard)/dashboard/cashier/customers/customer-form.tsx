"use client";

import { useT } from "@/lib/i18n/client";
import { FormField } from "@/components/form-field";
import { FormActions } from "@/components/modals/form-actions";
import { useModalAction } from "@/components/modals/use-modal-action";
import { PersonFields } from "@/components/person-fields";
import { FieldError, FieldGroup } from "@/components/ui/field";
import type { CustomerModal } from "@/lib/stores/modal-store";
import { saveCustomer } from "./actions";

export function CustomerForm({ user, canSetPassword }: Omit<CustomerModal, "type">) {
  const t = useT();
  const [state, action, pending] = useModalAction(saveCustomer.bind(null, user?.id ?? null));

  return (
    <form action={action}>
      <FieldGroup>
        {state.message && <FieldError>{state.message}</FieldError>}
        <PersonFields person={user} state={state} />
        <FormField label={t("Correo (opcional)")} name="email" type="email" defaultValue={state.values?.email ?? user?.email ?? ""} errors={state.errors?.email} />
        {canSetPassword && (
          <FormField
            label={t("Contraseña (opcional)")}
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            errors={state.errors?.password}
          />
        )}
        <FormActions pending={pending} />
      </FieldGroup>
    </form>
  );
}
