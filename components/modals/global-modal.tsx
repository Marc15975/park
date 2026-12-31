"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { CategoryForm } from "@/app/(dashboard)/dashboard/admin/categories/category-form";
import { ServiceForm } from "@/app/(dashboard)/dashboard/admin/services/service-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useModalStore, type Modal } from "@/lib/stores/modal-store";

// Para un modal nuevo: añade su tipo en el store y su caso aquí.
function renderModal(modal: Modal) {
  switch (modal.type) {
    case "category-form":
      return {
        title: modal.category ? "Editar categoría" : "Nueva categoría",
        body: <CategoryForm category={modal.category} />,
      };
    case "service-form":
      return {
        title: modal.service ? "Editar servicio" : "Nuevo servicio",
        body: <ServiceForm service={modal.service} categories={modal.categories} />,
      };
  }
}

export function GlobalModal() {
  const { modal, isOpen, version, closeModal } = useModalStore();
  const pathname = usePathname();

  // Al cambiar de página (o salir de la sesión) no debe quedar un modal abierto.
  useEffect(() => () => closeModal(), [pathname, closeModal]);

  const content = modal && renderModal(modal);
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeModal()}>
      {content && (
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{content.title}</DialogTitle>
          </DialogHeader>
          <div key={version}>{content.body}</div>
        </DialogContent>
      )}
    </Dialog>
  );
}
