import Link from "next/link";
import { listCategories } from "@/lib/data/categories";
import { DeleteButton } from "./delete-button";

export default async function CategoriesPage() {
  const categories = await listCategories();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Categorías</h1>
        <Link
          href="/dashboard/admin/categories/new"
          className="rounded-md bg-foreground px-4 py-2 text-sm text-background"
        >
          Nueva categoría
        </Link>
      </div>

      {categories.length === 0 ? (
        <p className="mt-6">Todavía no hay categorías.</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-foreground/25">
                <th className="py-2 pr-4">Nombre</th>
                <th className="py-2 pr-4">Descripción</th>
                <th className="py-2 pr-4">Servicios</th>
                <th className="py-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category.id} className="border-b border-foreground/10 align-top">
                  <td className="py-2 pr-4">{category.name}</td>
                  <td className="py-2 pr-4">{category.description ?? "—"}</td>
                  <td className="py-2 pr-4">{category._count.services}</td>
                  <td className="py-2">
                    <div className="flex gap-3">
                      <Link href={`/dashboard/admin/categories/${category.id}/edit`} className="underline">
                        Editar
                      </Link>
                      <DeleteButton id={category.id} name={category.name} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
