"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { setServiceActive } from "./actions";

export function ActiveButton({ id, active }: { id: number; active: boolean }) {
  const [pending, startTransition] = useTransition();
  return (
    <Button
      variant="outline"
      size="sm"
      disabled={pending}
      onClick={() => startTransition(() => setServiceActive(id, !active))}
    >
      {active ? "Retirar" : "Activar"}
    </Button>
  );
}
