"use client";

import { useActionState } from "react";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { FieldError, FieldGroup } from "@/components/ui/field";
import { useModalStore, type CategoryModal } from "@/lib/stores/modal-store";
import type { FormState } from "@/lib/validation/form-state";
import { saveCategory } from "./actions";

export function CategoryForm({ category }: { category: CategoryModal["category"] }) {
  const closeModal = useModalStore((store) => store.closeModal);
  const [state, action, pending] = useActionState(async (previous: FormState, form: FormData) => {
    const { version } = useModalStore.getState();
    const result = await saveCategory(category?.id ?? null, previous, form);
    if (result.ok) closeModal(version);
    return result;
  }, {});

  return (
    <form action={action}>
      <FieldGroup>
        {state.message && <FieldError>{state.message}</FieldError>}
        <FormField
          label="Nombre"
          name="name"
          required
          maxLength={50}
          defaultValue={state.values?.name ?? category?.name}
          errors={state.errors?.name}
        />
        <FormField
          label="Descripción (opcional)"
          name="description"
          maxLength={200}
          defaultValue={state.values?.description ?? category?.description ?? ""}
          errors={state.errors?.description}
        />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => closeModal()}>
            Cancelar
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? "Guardando…" : "Guardar"}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
