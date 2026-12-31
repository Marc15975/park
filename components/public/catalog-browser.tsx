"use client";

import { useT } from "@/lib/i18n/client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FerrisWheel, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { toCents } from "@/lib/money";
import { normalize } from "@/lib/search";

type Category = {
  id: number;
  name: string;
  services: { id: number; name: string; description: string | null; price: string; image: string | null }[];
};

export function CatalogBrowser({ categories }: { categories: Category[] }) {
  const t = useT();
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [order, setOrder] = useState("name");

  const wanted = normalize(query.trim());
  const services = categories
    .filter((category) => categoryId === null || category.id === categoryId)
    .flatMap((category) => category.services.map((service) => ({ ...service, category: category.name })))
    .filter((service) => normalize(`${service.name} ${service.description ?? ""}`).includes(wanted))
    .sort((a, b) => {
      if (order === "name") return a.name.localeCompare(b.name, "es");
      const difference = Number(toCents(a.price) - toCents(b.price));
      return order === "cheapest" ? difference : -difference;
    });

  const clear = () => {
    setQuery("");
    setCategoryId(null);
  };

  return (
    <>
      <div className="rounded-md border bg-card p-4 shadow-md">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              aria-label={t("Buscar en el catálogo")}
              placeholder={t("Buscar atracciones…")}
              className="h-10 pl-9"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <NativeSelect
            aria-label={t("Ordenar")}
            className="w-full sm:w-56 [&>select]:h-10"
            value={order}
            onChange={(event) => setOrder(event.target.value)}
          >
            <NativeSelectOption value="name">{t("Nombre (A-Z)")}</NativeSelectOption>
            <NativeSelectOption value="cheapest">{t("Precio: menor primero")}</NativeSelectOption>
            <NativeSelectOption value="expensive">{t("Precio: mayor primero")}</NativeSelectOption>
          </NativeSelect>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {[{ id: null, name: t("Todo") }, ...categories].map((category) => (
            <Button
              key={category.id ?? "all"}
              type="button"
              variant={categoryId === category.id ? "default" : "outline"}
              aria-pressed={categoryId === category.id}
              onClick={() => setCategoryId(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        {services.length} {services.length === 1 ? t("resultado") : t("resultados")}
      </p>

      {services.length === 0 ? (
        <div className="mt-4 rounded-md border border-dashed p-10 text-center">
          <p>{t("No encontramos nada con esa búsqueda.")}</p>
          <Button type="button" variant="outline" className="mt-4" onClick={clear}>
            {t("Quitar filtros")}
          </Button>
        </div>
      ) : (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-md border bg-card shadow-sm transition hover:border-[#c79be8] hover:shadow-xl"
            >
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-linear-to-br from-[#2b2350] to-[#8a4a6e]">
                {service.image ? (
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <FerrisWheel className="size-14 text-white/40" />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <Badge variant="secondary" className="self-start">
                  {service.category}
                </Badge>
                <h2 className="mt-3 text-xl font-bold">{service.name}</h2>
                <p className="mt-1 flex-1 text-sm font-light text-muted-foreground">{service.description}</p>
                <p className="mt-4 border-t pt-3 text-2xl font-semibold text-primary">Bs {service.price}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-12 flex flex-col items-center gap-4 rounded-md bg-[#1f1938] p-8 text-center text-white">
        <p className="font-heading text-2xl font-bold">{t("¿Cuánto costará tu visita?")}</p>
        <Link href="/#visit" className={buttonVariants({ size: "lg", className: "px-6" })}>
          {t("Arma tu visita")}
        </Link>
      </div>
    </>
  );
}
