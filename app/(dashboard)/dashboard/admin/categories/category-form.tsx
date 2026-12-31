"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Field } from "@/components/field";
import type { FormState } from "@/lib/validation/form-state";
import { saveCategory } from "./actions";

type Props = { category?: { id: number; name: string; description: string | null } };

export function CategoryForm({ category }: Props) {
  const save = saveCategory.bind(null, category?.id ?? null);
  const [state, action, pending] = useActionState(save, {} as FormState);
  return (
    <form action={action} className="mt-4 flex max-w-md flex-col gap-4">
      {state.message && (
        <p role="alert" className="text-sm text-red-600">
          {state.message}
        </p>
      )}
      <Field
        label="Nombre"
        name="name"
        required
        maxLength={50}
        defaultValue={state.values?.name ?? category?.name}
        errors={state.errors?.name}
      />
      <Field
        label="Descripción (opcional)"
        name="description"
        maxLength={200}
        defaultValue={state.values?.description ?? category?.description ?? ""}
        errors={state.errors?.description}
      />
      <div className="flex items-center gap-4">
        <button
          disabled={pending}
          className="rounded-md bg-foreground px-4 py-2 text-background disabled:opacity-50"
        >
          {pending ? "Guardando…" : "Guardar"}
        </button>
        <Link href="/dashboard/admin/categories" className="text-sm underline">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
