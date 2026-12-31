"use client";

import { useT } from "@/lib/i18n/client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FerrisWheel } from "lucide-react";
import { QuantityStepper } from "@/components/quantity-stepper";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/stores/use-cart";
import { cn } from "@/lib/utils";

const serif = "font-heading font-bold";

type Category = {
  id: number;
  name: string;
  services: { id: number; name: string; description: string | null; price: string; image: string | null }[];
};

/** El visitante arma su visita; la selección se recuerda hasta que la compre en línea. */
export function VisitPlanner({ categories }: { categories: Category[] }) {
  const t = useT();
  const [filter, setFilter] = useState<number | null>(null);
  const all = categories.flatMap((category) => category.services);
  const visible = filter === null ? all : (categories.find((c) => c.id === filter)?.services ?? []);
  const { quantities, add, clear, chosen, count, total } = useCart(all);

  return (
    <>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {[{ id: null, name: t("Todo") }, ...categories].map((category) => (
          <Button
            key={category.id ?? "all"}
            type="button"
            variant="ghost"
            aria-pressed={filter === category.id}
            onClick={() => setFilter(category.id)}
            className="rounded-sm bg-card px-5 text-foreground shadow-sm hover:bg-muted hover:text-foreground aria-pressed:bg-[#1f1938] aria-pressed:text-white dark:aria-pressed:bg-primary dark:aria-pressed:text-primary-foreground"
          >
            {category.name}
          </Button>
        ))}
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((service) => {
          const quantity = quantities[service.id] ?? 0;
          return (
            <li
              key={service.id}
              className={cn(
                "flex flex-col overflow-hidden rounded-md bg-card shadow-md transition hover:-translate-y-1 hover:shadow-xl",
                quantity > 0 && "ring-2 ring-[#c79be8]",
              )}
            >
              <div className="relative flex aspect-[16/9] items-center justify-center bg-linear-to-br from-[#2b2350] to-[#8a4a6e]">
                {service.image ? (
                  <Image src={service.image} alt="" fill unoptimized className="object-cover" />
                ) : (
                  <FerrisWheel className="size-14 text-white/40" />
                )}
                <span className="absolute top-3 right-3 rounded-sm bg-card px-3 py-1 text-sm font-semibold">
                  Bs {service.price}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className={`${serif} text-xl`}>{service.name}</h3>
                <p className="mt-1 flex-1 text-sm font-light text-muted-foreground">{service.description}</p>
                <div className="mt-4 flex justify-end">
                  <QuantityStepper
                    name={service.name}
                    quantity={quantity}
                    onStep={(step) => add(service.id, step)}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {count > 0 && (
        // Se queda pegado abajo mientras se recorren las atracciones.
        <div
          data-visit-total
          className="sticky bottom-4 z-10 mt-8 flex flex-wrap items-center justify-between gap-4 rounded-md bg-[#1f1938] p-5 pr-6 text-white shadow-2xl"
        >
          <div>
            <p className="text-sm font-light text-white/70">
              {t("Tu visita: {count} {unit}", { count, unit: count === 1 ? t("entrada") : t("entradas") })} ·{" "}
              {chosen.map((item) => `${item.quantity} × ${item.name}`).join(", ")}
            </p>
            <p aria-live="polite" className={`${serif} mt-1 text-3xl`}>
              Total: Bs {total}
            </p>
            <p className="text-xs font-light text-white/60">{t("Puedes pagarlo en línea (simulado) o en caja.")}</p>
          </div>
          <div className="flex items-center gap-4">
            <button type="button" onClick={clear} className="text-sm underline">
              {t("Vaciar")}
            </button>
            <Link
              href="/dashboard/buy"
              className="rounded-sm bg-[#6d3a8c] px-4 py-2.5 text-sm font-medium hover:bg-[#8b52ad]"
            >
              {t("Comprar en línea")}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
