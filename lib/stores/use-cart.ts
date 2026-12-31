import { useEffect } from "react";
import { fromCents, subtotalCents, sumCents } from "@/lib/money";
import { useCartStore } from "./cart-store";

/** El carrito cruzado con los servicios que hay ahora: los retirados no cuentan. */
export function useCart<T extends { id: number; price: string }>(services: T[]) {
  const { quantities, add, clear } = useCartStore();
  useEffect(() => {
    void useCartStore.persist.rehydrate();
  }, []);

  const chosen = services
    .filter((service) => quantities[service.id])
    .map((service) => ({ ...service, quantity: quantities[service.id] }));
  return {
    quantities,
    add,
    clear,
    chosen,
    count: chosen.reduce((sum, item) => sum + item.quantity, 0),
    total: fromCents(sumCents(chosen.map((item) => subtotalCents(item.price, item.quantity, "0")))),
  };
}
