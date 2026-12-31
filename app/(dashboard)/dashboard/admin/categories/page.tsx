import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listCategories } from "@/lib/data/categories";
import { DeleteButton } from "./delete-button";
import { CategoryModalButton } from "./modal-button";

export default async function CategoriesPage() {
  const categories = await listCategories();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Categorías</h1>
        <CategoryModalButton>Nueva categoría</CategoryModalButton>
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
                    <CategoryModalButton
                      variant="outline"
                      size="sm"
                      category={{ id: category.id, name: category.name, description: category.description }}
                    >
                      Editar
                    </CategoryModalButton>
                    <DeleteButton id={category.id} name={category.name} />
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
