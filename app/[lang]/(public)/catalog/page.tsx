import { getT } from "@/lib/i18n/server";
import { LoadingText } from "@/components/loading-text";
import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogBrowser } from "@/components/public/catalog-browser";
import { listCatalog } from "@/lib/data/catalog";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: `${t("Catálogo")} · Monte Mayor` };
}

export default async function CatalogPage() {
  const t = await getT();
  return (
    <>
      <header className="bg-[#171231] px-4 pt-36 pb-20 text-center text-white">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("Catálogo")}</h1>
        <div className="mx-auto mt-5 h-[3px] w-[60px] bg-[#c79be8]" />
        <p className="mt-4 font-light">{t("Atracciones y entradas con sus precios.")}</p>
      </header>
      <div className="mx-auto -mt-8 max-w-[1200px] px-4 pb-24">
        <Suspense fallback={<LoadingText className="pt-16 text-center" />}>
          <Catalog />
        </Suspense>
      </div>
    </>
  );
}

async function Catalog() {
  const t = await getT();
  const categories = await listCatalog();
  if (categories.length === 0) return <p className="pt-16 text-center">{t("Pronto habrá servicios disponibles.")}</p>;
  return <CatalogBrowser categories={categories} />;
}
