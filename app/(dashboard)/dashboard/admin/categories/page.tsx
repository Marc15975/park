import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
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

export default async function CategoriesPage() {
  const categories = await listCategories();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Categorías</h1>
        <Link href="/dashboard/admin/categories/new" className={buttonVariants()}>
          Nueva categoría
        </Link>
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
                    <Link
                      href={`/dashboard/admin/categories/${category.id}/edit`}
                      className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                      Editar
                    </Link>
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
