import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { FerrisWheel } from "lucide-react";
import { listCatalog } from "@/lib/data/catalog";

export const metadata: Metadata = { title: "Catálogo · Monte Mayor" };

const serif = "font-(family-name:--font-serif-public) font-bold";

export default function CatalogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-32 pb-24">
      <h1 className={`${serif} text-center text-4xl uppercase sm:text-5xl`}>Catálogo</h1>
      <Suspense fallback={<p className="mt-10 text-center">Cargando…</p>}>
        <Catalog />
      </Suspense>
    </div>
  );
}

async function Catalog() {
  const categories = await listCatalog();
  if (categories.length === 0) return <p className="mt-10 text-center">Pronto habrá servicios disponibles.</p>;

  return categories.map((category) => (
    <section key={category.id} className="mt-14">
      <h2 className={`${serif} text-3xl`}>{category.name}</h2>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {category.services.map((service) => (
          <li key={service.id} className="overflow-hidden rounded-[7px] bg-white shadow-md">
            <div className="relative flex aspect-[3/2] items-center justify-center bg-[#323232]">
              {service.image ? (
                <Image src={service.image} alt="" fill unoptimized className="object-cover" />
              ) : (
                <FerrisWheel className="size-12 text-white/30" />
              )}
            </div>
            <div className="p-5">
              <h3 className={`${serif} text-xl`}>{service.name}</h3>
              {service.description && <p className="mt-1 text-sm text-[#555]">{service.description}</p>}
              <p className="mt-3 text-lg font-semibold text-[#2f7d3b]">Bs {service.price}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  ));
}
