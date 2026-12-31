"use client";

import type { TextKey } from "@/lib/i18n/translate";
import { useT } from "@/lib/i18n/client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { CategoryForm } from "@/app/[lang]/(dashboard)/dashboard/admin/categories/category-form";
import { ShiftForm } from "@/app/[lang]/(dashboard)/dashboard/admin/operators/shift-form";
import { ServiceForm } from "@/app/[lang]/(dashboard)/dashboard/admin/services/service-form";
import { StaffForm } from "@/app/[lang]/(dashboard)/dashboard/admin/users/staff-form";
import { SaleForm } from "@/app/[lang]/(dashboard)/dashboard/cashier/sales/sale-form";
import { CustomerForm } from "@/app/[lang]/(dashboard)/dashboard/cashier/customers/customer-form";
import { PasswordForm } from "@/app/[lang]/(dashboard)/dashboard/profile/password-form";
import { ProfileForm } from "@/app/[lang]/(dashboard)/dashboard/profile/profile-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useModalStore, type Modal } from "@/lib/stores/modal-store";
import { cn } from "@/lib/utils";

// Para un modal nuevo: añade su tipo en el store y su caso aquí.
function renderModal(modal: Modal): { title: string; body: React.ReactNode; wide?: boolean } {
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
    case "staff-form":
      return {
        title: modal.user ? "Editar usuario" : "Nuevo usuario",
        body: <StaffForm user={modal.user} isSelf={modal.isSelf} />,
      };
    case "customer-form":
      return {
        title: modal.user ? "Editar cliente" : "Nuevo cliente",
        body: <CustomerForm user={modal.user} canSetPassword={modal.canSetPassword} />,
      };
    case "shift-form":
      return {
        title: modal.shift ? "Editar turno" : "Nuevo turno",
        body: <ShiftForm shift={modal.shift} staff={modal.staff} services={modal.services} />,
      };
    case "sale-form":
      return {
        title: "Nueva venta",
        body: <SaleForm customers={modal.customers} services={modal.services} />,
        wide: true,
      };
    case "profile-form":
      return { title: "Editar perfil", body: <ProfileForm person={modal.person} /> };
    case "password-form":
      return { title: "Cambiar contraseña", body: <PasswordForm /> };
  }
}

export function GlobalModal() {
  const t = useT();
  const { modal, isOpen, version, closeModal } = useModalStore();
  const pathname = usePathname();

  // Al cambiar de página (o salir de la sesión) no debe quedar un modal abierto.
  useEffect(() => () => closeModal(), [pathname, closeModal]);

  const content = modal && renderModal(modal);
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeModal()}>
      {content && (
        <DialogContent className={cn("max-h-[90vh] overflow-y-auto", content.wide && "sm:max-w-2xl")}>
          <DialogHeader>
            <DialogTitle>{t(content.title as TextKey)}</DialogTitle>
          </DialogHeader>
          <div key={version}>{content.body}</div>
        </DialogContent>
      )}
    </Dialog>
  );
}
