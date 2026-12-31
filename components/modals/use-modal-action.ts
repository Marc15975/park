import { useActionState } from "react";
import { useModalStore } from "@/lib/stores/modal-store";
import type { FormState } from "@/lib/validation/form-state";

/** Ejecuta la Server Action de un modal y lo cierra si devuelve `ok`. */
export function useModalAction(action: (state: FormState, form: FormData) => Promise<FormState>) {
  const closeModal = useModalStore((store) => store.closeModal);
  return useActionState(async (previous: FormState, form: FormData) => {
    const { version } = useModalStore.getState();
    const result = await action(previous, form);
    if (result.ok) closeModal(version);
    return result;
  }, {});
}
