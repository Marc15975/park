import { beforeEach, describe, expect, it } from "vitest";
import { MAX_PER_SERVICE, useCartStore } from "../lib/stores/cart-store";
import { purchaseSchema } from "../lib/validation/purchase";

const buy = (items: unknown) => purchaseSchema.safeParse({ items, expectedTotal: "1.00" });

describe("compra en línea", () => {
  it("descarta precios y descuentos enviados", () => {
    const item = buy([{ serviceId: 1, quantity: 2, discount: "100", unitPrice: "0" }]).data?.items[0];
    expect(item).toEqual({ serviceId: 1, quantity: 2 });
  });

  it.each([
    [[]],
    [[{ serviceId: 1, quantity: 0 }]],
    [[{ serviceId: 1, quantity: 1.5 }]],
    [[{ serviceId: -1, quantity: 1 }]],
    [[{ serviceId: 1, quantity: 1 }, { serviceId: 1, quantity: 1 }]],
  ])("rechaza %o", (items) => expect(buy(items).success).toBe(false));
});

describe("carrito", () => {
  beforeEach(() => useCartStore.setState({ quantities: {} }));

  it("no pasa del máximo y quita las líneas en cero", () => {
    const { add } = useCartStore.getState();
    add(1, MAX_PER_SERVICE + 5);
    expect(useCartStore.getState().quantities).toEqual({ 1: MAX_PER_SERVICE });
    add(1, -100);
    expect(useCartStore.getState().quantities).toEqual({});
  });
});
