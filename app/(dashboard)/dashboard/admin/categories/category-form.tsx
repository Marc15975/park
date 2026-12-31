"use client";

import Link from "next/link";
import { useActionState } from "react";
import { FormField } from "@/components/form-field";
import { Button, buttonVariants } from "@/components/ui/button";
import { FieldError, FieldGroup } from "@/components/ui/field";
import type { FormState } from "@/lib/validation/form-state";
import { saveCategory } from "./actions";

type Props = { category?: { id: number; name: string; description: string | null } };

export function CategoryForm({ category }: Props) {
  const save = saveCategory.bind(null, category?.id ?? null);
  const [state, action, pending] = useActionState(save, {} as FormState);
  return (
    <form action={action} className="mt-4 max-w-md">
      <FieldGroup>
      {state.message && (
        <FieldError>{state.message}</FieldError>
      )}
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
      <div className="flex items-center gap-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Guardando…" : "Guardar"}
        </Button>
        <Link href="/dashboard/admin/categories" className={buttonVariants({ variant: "ghost" })}>
          Cancelar
        </Link>
      </div>
      </FieldGroup>
    </form>
  );
}
