"use client";

import { useT } from "@/lib/i18n/client";
import { startTransition, useActionState, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import type { FormState } from "@/lib/validation/form-state";

type Props = {
  title: string;
  /** Server Action ya enlazada con su id. */
  action: () => Promise<FormState>;
};

export function DeleteButton({ title, action: remove }: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(remove, {} as FormState);

  function confirmDelete() {
    setOpen(false);
    startTransition(action);
  }

  return (
    <div>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger render={<Button variant="destructive" size="sm" disabled={pending} />}>
          {t("Borrar")}
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            <AlertDialogDescription>{t("Esta acción no se puede deshacer.")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("Cancelar")}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirmDelete}>
              {t("Borrar")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {state.message && <FieldError className="mt-1 whitespace-normal">{state.message}</FieldError>}
    </div>
  );
}
