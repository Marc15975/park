"use client";

import { useT } from "@/lib/i18n/client";
import { FormField } from "@/components/form-field";
import { FormActions } from "@/components/modals/form-actions";
import { useModalAction } from "@/components/modals/use-modal-action";
import { PersonFields } from "@/components/person-fields";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import type { StaffModal } from "@/lib/stores/modal-store";
import { saveStaff } from "./actions";

export function StaffForm({ user, isSelf }: Omit<StaffModal, "type">) {
  const t = useT();
  const [state, action, pending] = useModalAction(saveStaff.bind(null, user?.id ?? null));
  const role = state.values?.role ?? user?.role ?? "CASHIER";

  return (
    <form action={action}>
      <FieldGroup>
        {state.message && <FieldError>{state.message}</FieldError>}
        <PersonFields person={user} state={state} />
        <FormField label={t("Correo")} name="email" type="email" required defaultValue={state.values?.email ?? user?.email ?? ""} errors={state.errors?.email} />
        <Field data-invalid={state.errors?.role ? true : undefined}>
          <FieldLabel htmlFor="role">{t("Rol")}</FieldLabel>
          <NativeSelect key={role} id="role" name="role" className="w-full" defaultValue={role}>
            {!isSelf && <NativeSelectOption value="CASHIER">{t("Cajero")}</NativeSelectOption>}
            <NativeSelectOption value="ADMIN">{t("Administrador")}</NativeSelectOption>
          </NativeSelect>
          {state.errors?.role && <FieldError>{state.errors.role[0]}</FieldError>}
        </Field>
        {!isSelf && (
          <FormField
            label={user ? t("Contraseña nueva (vacía para no cambiarla)") : t("Contraseña")}
            name="password"
            type="password"
            autoComplete="new-password"
            required={!user}
            minLength={8}
            errors={state.errors?.password}
          />
        )}
        <FormActions pending={pending} />
      </FieldGroup>
    </form>
  );
}
