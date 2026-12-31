"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FerrisWheel, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fromCents, subtotalCents, sumCents } from "@/lib/money";
import { cn } from "@/lib/utils";

const MAX = 20;
const serif = "font-(family-name:--font-serif-public) font-bold";

type Category = {
  id: number;
  name: string;
  services: { id: number; name: string; description: string | null; price: string; image: string | null }[];
};

/** Calculadora para el visitante: no guarda nada ni compra, solo suma los precios del catálogo. */
export function VisitPlanner({ categories }: { categories: Category[] }) {
  const [filter, setFilter] = useState<number | null>(null);
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const all = categories.flatMap((category) => category.services);
  const visible = filter === null ? all : (categories.find((c) => c.id === filter)?.services ?? []);
  const chosen = all.filter((service) => quantities[service.id]);
  const total = sumCents(chosen.map((s) => subtotalCents(s.price, quantities[s.id], "0")));
  const tickets = chosen.reduce((sum, service) => sum + quantities[service.id], 0);

  const change = (id: number, step: number) =>
    setQuantities((current) => ({
      ...current,
      [id]: Math.min(MAX, Math.max(0, (current[id] ?? 0) + step)),
    }));

  return (
    <>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {[{ id: null, name: "Todo" }, ...categories].map((category) => (
          <Button
            key={category.id ?? "all"}
            type="button"
            variant="ghost"
            aria-pressed={filter === category.id}
            onClick={() => setFilter(category.id)}
            className="rounded-full bg-white px-5 text-[#151515] shadow-sm hover:bg-[#e7e7e7] hover:text-[#151515] aria-pressed:bg-[#323232] aria-pressed:text-white dark:hover:bg-[#e7e7e7]"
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
                "flex flex-col overflow-hidden rounded-[7px] bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl",
                quantity > 0 && "ring-2 ring-[#41a451]",
              )}
            >
              <div className="relative flex aspect-[16/9] items-center justify-center bg-linear-to-br from-[#2b2350] to-[#8a4a6e]">
                {service.image ? (
                  <Image src={service.image} alt="" fill unoptimized className="object-cover" />
                ) : (
                  <FerrisWheel className="size-14 text-white/40" />
                )}
                <span className="absolute top-3 right-3 rounded-full bg-white px-3 py-1 text-sm font-semibold">
                  Bs {service.price}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className={`${serif} text-xl`}>{service.name}</h3>
                <p className="mt-1 flex-1 text-sm font-light text-[#444]">{service.description}</p>
                <div className="mt-4 flex items-center justify-end gap-3">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label={`Quitar ${service.name}`}
                    disabled={quantity === 0}
                    onClick={() => change(service.id, -1)}
                    className="rounded-full bg-[#f0f0f0] text-[#151515]"
                  >
                    <Minus />
                  </Button>
                  <output aria-label={`Cantidad de ${service.name}`} className="w-6 text-center font-semibold">
                    {quantity}
                  </output>
                  <Button
                    type="button"
                    size="icon"
                    aria-label={`Agregar ${service.name}`}
                    disabled={quantity === MAX}
                    onClick={() => change(service.id, 1)}
                    className="rounded-full bg-[#2f7d3b] text-white hover:bg-[#41a451]"
                  >
                    <Plus />
                  </Button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {tickets > 0 && (
        // Se queda pegado abajo mientras se recorren las atracciones.
        <div data-visit-total className="sticky bottom-4 z-10 mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[7px] bg-[#323232] p-5 pr-6 text-white shadow-2xl">
          <div>
            <p className="text-sm font-light text-white/70">
              Tu visita: {tickets} {tickets === 1 ? "entrada" : "entradas"} ·{" "}
              {chosen.map((service) => `${quantities[service.id]} × ${service.name}`).join(", ")}
            </p>
            <p aria-live="polite" className={`${serif} mt-1 text-3xl`}>
              Total: Bs {fromCents(total)}
            </p>
            <p className="text-xs font-light text-white/60">Precio referencial. La compra se hace en caja.</p>
          </div>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => setQuantities({})} className="text-sm underline">
              Vaciar
            </button>
            <Link href="/register" className="rounded-[5px] bg-[#2f7d3b] px-4 py-2.5 text-sm font-medium hover:bg-[#41a451]">
              Crear mi cuenta
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
