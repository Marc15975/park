import "server-only";
import { requireAccess } from "@/lib/auth/dal";
import { db } from "@/lib/db";

export async function listCategories() {
  await requireAccess("/dashboard/admin");
  return db.category.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, description: true, _count: { select: { services: true } } },
  });
}
