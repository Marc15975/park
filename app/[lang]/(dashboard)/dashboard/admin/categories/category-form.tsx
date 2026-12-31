"use client";

import { useT } from "@/lib/i18n/client";
import { FormField } from "@/components/form-field";
import { FormActions } from "@/components/modals/form-actions";
import { useModalAction } from "@/components/modals/use-modal-action";
import { FieldError, FieldGroup } from "@/components/ui/field";
import type { CategoryModal } from "@/lib/stores/modal-store";
import { saveCategory } from "./actions";

export function CategoryForm({ category }: { category: CategoryModal["category"] }) {
  const t = useT();
  const [state, action, pending] = useModalAction(saveCategory.bind(null, category?.id ?? null));

  return (
    <form action={action}>
      <FieldGroup>
        {state.message && <FieldError>{state.message}</FieldError>}
        <FormField
          label={t("Nombre")}
          name="name"
          required
          maxLength={50}
          defaultValue={state.values?.name ?? category?.name}
          errors={state.errors?.name}
        />
        <FormField
          label={t("Descripción (opcional)")}
          name="description"
          maxLength={200}
          defaultValue={state.values?.description ?? category?.description ?? ""}
          errors={state.errors?.description}
        />
        <FormActions pending={pending} />
      </FieldGroup>
    </form>
  );
}
