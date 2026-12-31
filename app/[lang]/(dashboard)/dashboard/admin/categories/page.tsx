import { getT } from "@/lib/i18n/server";
import { DeleteButton } from "@/components/delete-button";
import { ModalButton } from "@/components/modals/modal-button";
import { DataTable } from "@/components/data-table";
import { listCategories } from "@/lib/data/categories";
import { deleteCategory } from "./actions";

export default async function CategoriesPage() {
  const t = await getT();
  const categories = await listCategories();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{t("Categorías")}</h1>
        <ModalButton modal={{ type: "category-form" }}>{t("Nueva categoría")}</ModalButton>
      </div>

      {categories.length === 0 ? (
        <p className="mt-6">{t("Todavía no hay categorías.")}</p>
      ) : (
        <DataTable
          columns={[
            { label: "Nombre" },
            { label: "Descripción", className: "whitespace-normal" },
            { label: "Servicios" },
            { label: "Acciones" },
          ]}
          rows={categories.map((category) => ({
            id: category.id,
            search: `${category.name} ${category.description ?? ""}`,
            cells: {
              Nombre: category.name,
              Descripción: category.description ?? "—",
              Servicios: category._count.services,
              Acciones: (
                <div className="flex items-start gap-2">
                  <ModalButton
                    variant="outline"
                    size="sm"
                    modal={{
                      type: "category-form",
                      category: { id: category.id, name: category.name, description: category.description },
                    }}
                  >
                    {t("Editar")}
                  </ModalButton>
                  <DeleteButton
                    title={t("¿Borrar la categoría «{name}»?", { name: category.name })}
                    action={deleteCategory.bind(null, category.id)}
                  />
                </div>
              ),
            },
          }))}
        />
      )}
    </>
  );
}
