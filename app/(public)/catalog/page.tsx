import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogBrowser } from "@/components/public/catalog-browser";
import { listCatalog } from "@/lib/data/catalog";

export const metadata: Metadata = { title: "Catálogo · Monte Mayor" };

export default function CatalogPage() {
  return (
    <>
      <header className="bg-[#171231] px-4 pt-36 pb-20 text-center text-white">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Catálogo</h1>
        <div className="mx-auto mt-5 h-[3px] w-[60px] bg-[#c79be8]" />
        <p className="mt-4 font-light">Atracciones y entradas con sus precios.</p>
      </header>
      <div className="mx-auto -mt-8 max-w-[1200px] px-4 pb-24">
        <Suspense fallback={<p className="pt-16 text-center">Cargando…</p>}>
          <Catalog />
        </Suspense>
      </div>
    </>
  );
}

async function Catalog() {
  const categories = await listCatalog();
  if (categories.length === 0) return <p className="pt-16 text-center">Pronto habrá servicios disponibles.</p>;
  return <CatalogBrowser categories={categories} />;
}
