"use client";

import { useT } from "@/lib/i18n/client";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/lib/stores/modal-store";

/** Botones Cancelar y Guardar de los formularios en modal. */
export function FormActions({ pending }: { pending: boolean }) {
  const t = useT();
  const closeModal = useModalStore((store) => store.closeModal);
  return (
    <div className="flex justify-end gap-2">
      <Button type="button" variant="outline" onClick={() => closeModal()}>
        {t("Cancelar")}
      </Button>
      <Button type="submit" disabled={pending}>
        {pending ? t("Guardando…") : t("Guardar")}
      </Button>
    </div>
  );
}
