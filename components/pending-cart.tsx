"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useCartStore } from "@/lib/stores/cart-store";

/** Recuerda la visita armada en la portada antes de iniciar sesión. */
export function PendingCart() {
  const quantities = useCartStore((store) => store.quantities);
  useEffect(() => {
    void useCartStore.persist.rehydrate();
  }, []);

  const count = Object.values(quantities).reduce((sum, value) => sum + value, 0);
  if (!count) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-md border bg-accent p-4 text-accent-foreground">
      <p className="flex items-center gap-2 text-sm font-medium">
        <ShoppingCart className="size-4" />
        Tienes una visita armada con {count} {count === 1 ? "entrada" : "entradas"}.
      </p>
      <Link href="/dashboard/buy" className={buttonVariants()}>
        Continuar compra
      </Link>
    </div>
  );
}
