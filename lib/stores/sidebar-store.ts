import { create } from "zustand";

// En un store y no en el componente: al cambiar de idioma la página se vuelve a montar.
export const useSidebarStore = create<{ open: boolean; setOpen: (open: boolean) => void }>((set) => ({
  open: true,
  setOpen: (open) => set({ open }),
}));
