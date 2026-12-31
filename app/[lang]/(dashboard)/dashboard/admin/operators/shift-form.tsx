"use client";

import { useT } from "@/lib/i18n/client";
import { useId } from "react";
import { FormField } from "@/components/form-field";
import { FormActions } from "@/components/modals/form-actions";
import { useModalAction } from "@/components/modals/use-modal-action";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import type { ShiftModal } from "@/lib/stores/modal-store";
import { saveShift } from "./actions";

type SelectProps = {
  label: string;
  name: string;
  placeholder: string;
  options: { id: number; name: string }[];
  defaultValue: string | number;
  errors?: string[];
};

function SelectField({ label, name, placeholder, options, defaultValue, errors }: SelectProps) {
  const id = useId();
  return (
    <Field data-invalid={errors ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {/* La clave evita que el navegador restablezca la elección tras un error. */}
      <NativeSelect key={defaultValue} id={id} name={name} className="w-full" required defaultValue={defaultValue}>
        <NativeSelectOption value="" disabled>
          {placeholder}
        </NativeSelectOption>
        {options.map((option) => (
          <NativeSelectOption key={option.id} value={option.id}>
            {option.name}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      {errors && <FieldError>{errors[0]}</FieldError>}
    </Field>
  );
}

export function ShiftForm({ shift, staff, services }: Omit<ShiftModal, "type">) {
  const t = useT();
  const [state, action, pending] = useModalAction(saveShift.bind(null, shift?.id ?? null));

  // La persona y el servicio del turno se muestran aunque ya no estén activos.
  const withCurrent = (options: { id: number; name: string }[], id?: number, name?: string) =>
    id && name && !options.some((option) => option.id === id) ? [...options, { id, name }] : options;

  return (
    <form action={action}>
      <FieldGroup>
        {state.message && <FieldError>{state.message}</FieldError>}
        <SelectField
          label={t("Persona")}
          name="userId"
          placeholder={t("Elige una persona")}
          options={withCurrent(staff, shift?.userId, shift?.userName)}
          defaultValue={state.values?.userId ?? shift?.userId ?? ""}
          errors={state.errors?.userId}
        />
        <SelectField
          label={t("Servicio")}
          name="serviceId"
          placeholder={t("Elige un servicio")}
          options={withCurrent(services, shift?.serviceId, shift?.serviceName)}
          defaultValue={state.values?.serviceId ?? shift?.serviceId ?? ""}
          errors={state.errors?.serviceId}
        />
        <FormField label={t("Desde")} name="startDate" type="date" required defaultValue={state.values?.startDate ?? shift?.startDate ?? ""} errors={state.errors?.startDate} />
        <FormField label={t("Hasta (incluido)")} name="endDate" type="date" required defaultValue={state.values?.endDate ?? shift?.endDate ?? ""} errors={state.errors?.endDate} />
        <FormActions pending={pending} />
      </FieldGroup>
    </form>
  );
}
