import "server-only";
import { requireAccess } from "@/lib/auth/dal";
import { db } from "@/lib/db";

export async function listServices() {
  await requireAccess("/dashboard/admin");
  const services = await db.service.findMany({
    orderBy: [{ active: "desc" }, { name: "asc" }],
    include: { category: { select: { name: true } } },
  });
  // Decimal no puede pasar a componentes de cliente: se envía como texto.
  return services.map((service) => ({
    id: service.id,
    name: service.name,
    description: service.description,
    price: service.price.toFixed(2),
    image: service.image,
    active: service.active,
    categoryId: service.categoryId,
    categoryName: service.category.name,
  }));
}
