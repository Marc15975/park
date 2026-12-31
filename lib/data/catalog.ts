import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { db } from "@/lib/db";

/** Consulta pública: sin sesión, y solo servicios activos con los campos del catálogo. */
export const listCatalog = cache(async () => {
  // Los precios cambian: se lee en cada visita, no al compilar.
  await connection();
  const categories = await db.category.findMany({
    where: { services: { some: { active: true } } },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      services: {
        where: { active: true },
        orderBy: { name: "asc" },
        select: { id: true, name: true, description: true, price: true, image: true },
      },
    },
  });
  return categories.map((category) => ({
    ...category,
    services: category.services.map((service) => ({ ...service, price: service.price.toFixed(2) })),
  }));
});
