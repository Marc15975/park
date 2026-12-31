import { notFound } from "next/navigation";
import { findCategory } from "@/lib/data/categories";
import { idSchema } from "@/lib/validation/category";
import { CategoryForm } from "../../category-form";

export default async function EditCategoryPage({ params }: PageProps<"/dashboard/admin/categories/[id]/edit">) {
  const id = idSchema.safeParse((await params).id);
  const category = id.success ? await findCategory(id.data) : null;
  if (!category) notFound();
  return (
    <>
      <h1 className="text-2xl font-semibold">Editar categoría</h1>
      {/* La clave reconstruye el formulario si los datos cambian: Next conserva el anterior al navegar. */}
      <CategoryForm key={JSON.stringify(category)} category={category} />
    </>
  );
}
