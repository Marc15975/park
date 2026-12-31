import { create } from "zustand";
import type { Person } from "@/components/person-fields";

/** Cada modal de la aplicación: su tipo y los datos que necesita para abrirse. */
export type CategoryModal = {
  type: "category-form";
  category?: { id: number; name: string; description: string | null };
};

export type ServiceModal = {
  type: "service-form";
  service?: {
    id: number;
    name: string;
    description: string | null;
    price: string;
    image: string | null;
    categoryId: number;
  };
  categories: { id: number; name: string }[];
};

type UserData = Person & { id: number; email: string | null };

export type StaffModal = {
  type: "staff-form";
  user?: UserData & { role: string };
  isSelf: boolean;
};

export type CustomerModal = {
  type: "customer-form";
  user?: UserData;
  canSetPassword: boolean;
};

export type SaleModal = {
  type: "sale-form";
  customers: { id: number; label: string }[];
  services: { id: number; name: string; price: string }[];
};

export type ShiftModal = {
  type: "shift-form";
  shift?: {
    id: number;
    userId: number;
    userName: string;
    serviceId: number;
    serviceName: string;
    startDate: string;
    endDate: string;
  };
  staff: { id: number; name: string }[];
  services: { id: number; name: string }[];
};

export type Modal =
  | ShiftModal
  | SaleModal
  | CategoryModal
  | ServiceModal
  | StaffModal
  | CustomerModal
  | { type: "profile-form"; person: Person }
  | { type: "password-form" };

type ModalStore = {
  modal: Modal | null;
  isOpen: boolean;
  /** Cambia en cada apertura: así el contenido empieza siempre limpio. */
  version: number;
  openModal: (modal: Modal) => void;
  /** Con `version`, solo cierra si sigue abierto ese mismo modal. */
  closeModal: (version?: number) => void;
};

// Solo estado de interfaz. No guardar aquí datos de sesión ni listas del servidor.
export const useModalStore = create<ModalStore>()((set) => ({
  modal: null,
  isOpen: false,
  version: 0,
  openModal: (modal) => set((state) => ({ modal, isOpen: true, version: state.version + 1 })),
  // `modal` se conserva para que el contenido no desaparezca durante la animación.
  closeModal: (version) =>
    set((state) => (version === undefined || version === state.version ? { isOpen: false } : state)),
}));
