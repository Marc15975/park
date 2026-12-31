"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/validation/form-state";
import { deleteCategory } from "./actions";

export function DeleteButton({ id, name }: { id: number; name: string }) {
  const [state, action, pending] = useActionState(deleteCategory.bind(null, id), {} as FormState);
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!confirm(`¿Borrar la categoría "${name}"?`)) event.preventDefault();
      }}
    >
      <button disabled={pending} className="text-red-600 underline disabled:opacity-50">
        Borrar
      </button>
      {state.message && (
        <p role="alert" className="text-red-600">
          {state.message}
        </p>
      )}
    </form>
  );
}
