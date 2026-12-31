import { DeleteButton } from "@/components/delete-button";
import { ModalButton } from "@/components/modals/modal-button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listCategories } from "@/lib/data/categories";
import { deleteCategory } from "./actions";

export default async function CategoriesPage() {
  const categories = await listCategories();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Categorías</h1>
        <ModalButton modal={{ type: "category-form" }}>Nueva categoría</ModalButton>
      </div>

      {categories.length === 0 ? (
        <p className="mt-6">Todavía no hay categorías.</p>
      ) : (
        <Table className="mt-6">
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Descripción</TableHead>
              <TableHead>Servicios</TableHead>
              <TableHead>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell>{category.name}</TableCell>
                <TableCell className="whitespace-normal">{category.description ?? "—"}</TableCell>
                <TableCell>{category._count.services}</TableCell>
                <TableCell>
                  <div className="flex items-start gap-2">
                    <ModalButton
                      variant="outline"
                      size="sm"
                      modal={{ type: "category-form", category: { id: category.id, name: category.name, description: category.description } }}
                    >
                      Editar
                    </ModalButton>
                    <DeleteButton
                      title={`¿Borrar la categoría «${category.name}»?`}
                      action={deleteCategory.bind(null, category.id)}
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </>
  );
}
