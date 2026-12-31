"use client";

import { Button } from "@/components/ui/button";
import { useModalStore } from "@/lib/stores/modal-store";

/** Botones Cancelar y Guardar de los formularios en modal. */
export function FormActions({ pending }: { pending: boolean }) {
  const closeModal = useModalStore((store) => store.closeModal);
  return (
    <div className="flex justify-end gap-2">
      <Button type="button" variant="outline" onClick={() => closeModal()}>
        Cancelar
      </Button>
      <Button type="submit" disabled={pending}>
        {pending ? "Guardando…" : "Guardar"}
      </Button>
    </div>
  );
}
