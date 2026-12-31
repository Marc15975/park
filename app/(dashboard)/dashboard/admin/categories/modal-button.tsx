"use client";

import { Button } from "@/components/ui/button";
import { useModalStore, type Modal } from "@/lib/stores/modal-store";

type Props = React.ComponentProps<typeof Button> & { category?: Modal["category"] };

export function CategoryModalButton({ category, ...props }: Props) {
  const openModal = useModalStore((store) => store.openModal);
  return <Button {...props} onClick={() => openModal({ type: "category-form", category })} />;
}
