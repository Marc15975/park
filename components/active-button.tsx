"use client";

import { useMessage } from "@/lib/i18n/client";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";

type Props = {
  active: boolean;
  /** Server Action ya enlazada con el id y el nuevo estado. */
  action: () => Promise<void>;
  labels?: [deactivate: string, activate: string];
};

export function ActiveButton({ active, action, labels = ["Desactivar", "Activar"] }: Props) {
  const translate = useMessage();
  const [pending, startTransition] = useTransition();
  return (
    <Button variant="outline" size="sm" disabled={pending} onClick={() => startTransition(action)}>
      {translate(active ? labels[0] : labels[1])}
    </Button>
  );
}
