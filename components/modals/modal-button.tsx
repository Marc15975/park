"use client";

import { Button } from "@/components/ui/button";
import { useModalStore, type Modal } from "@/lib/stores/modal-store";

type Props = React.ComponentProps<typeof Button> & { modal: Modal };

export function ModalButton({ modal, ...props }: Props) {
  const openModal = useModalStore((store) => store.openModal);
  return <Button {...props} onClick={() => openModal(modal)} />;
}
