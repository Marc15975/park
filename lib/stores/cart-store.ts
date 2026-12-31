import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const MAX_PER_SERVICE = 20;

type CartStore = {
  /** Cantidad por id de servicio. Sin precios: esos se leen siempre del servidor. */
  quantities: Record<number, number>;
  add: (id: number, step: number) => void;
  clear: () => void;
};

// Se guarda en el navegador para no perder la selección al registrarse o iniciar sesión.
export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      quantities: {},
      add: (id, step) =>
        set(({ quantities }) => {
          const next = { ...quantities };
          const value = Math.min(MAX_PER_SERVICE, Math.max(0, (next[id] ?? 0) + step));
          if (value) next[id] = value;
          else delete next[id];
          return { quantities: next };
        }),
      clear: () => set({ quantities: {} }),
    }),
    {
      name: "monte-mayor-cart",
      // Con `window.`, donde no hay almacenamiento el carrito sigue funcionando en memoria.
      storage: createJSONStorage(() => window.localStorage),
      // Se carga después del primer pintado, para que coincida con el del servidor.
      skipHydration: true,
    },
  ),
);
