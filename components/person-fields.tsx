import { useT } from "@/lib/i18n/client";
import { FormField } from "@/components/form-field";
import type { FormState } from "@/lib/validation/form-state";

export type Person = {
  firstName: string;
  lastName: string;
  nationalId: string | null;
  phone: string | null;
  birthDate: string | null;
};

export function PersonFields({ person, state }: { person?: Person; state: FormState }) {
  const t = useT();
  const field = (name: keyof Person) => ({
    name,
    defaultValue: state.values?.[name] ?? person?.[name] ?? "",
    errors: state.errors?.[name],
  });
  return (
    <>
      <FormField label={t("Nombre")} required maxLength={30} {...field("firstName")} />
      <FormField label={t("Apellido")} required maxLength={30} {...field("lastName")} />
      <FormField label={t("Carnet de identidad (opcional)")} maxLength={15} {...field("nationalId")} />
      <FormField label={t("Celular (opcional)")} type="tel" maxLength={16} {...field("phone")} />
      <FormField label={t("Fecha de nacimiento (opcional)")} type="date" {...field("birthDate")} />
    </>
  );
}
