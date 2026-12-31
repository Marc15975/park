"use client";

import { useT } from "@/lib/i18n/client";
import Link from "next/link";
import { useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useCartStore } from "@/lib/stores/cart-store";

/** Recuerda la visita armada en la portada antes de iniciar sesión. */
export function PendingCart() {
  const t = useT();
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
        {t("Tienes una visita armada con {count} {unit}.", { count, unit: count === 1 ? t("entrada") : t("entradas") })}
      </p>
      <Link href="/dashboard/buy" className={buttonVariants()}>
        {t("Continuar compra")}
      </Link>
    </div>
  );
}
