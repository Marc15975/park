import { requireAccess } from "@/lib/auth/dal";
import { CategoryForm } from "../category-form";

export default async function NewCategoryPage() {
  await requireAccess("/dashboard/admin");
  return (
    <>
      <h1 className="text-2xl font-semibold">Nueva categoría</h1>
      <CategoryForm />
    </>
  );
}
