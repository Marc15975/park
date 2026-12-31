import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { requireAccess } from "@/lib/auth/dal";

export default async function AdminPage() {
  await requireAccess("/dashboard/admin");
  return (
    <>
      <h1 className="text-2xl font-semibold">Administración</h1>
      <ul className="mt-4 flex flex-col gap-2">
        <li>
          <Link href="/dashboard/admin/reports" className={buttonVariants({ variant: "outline" })}>
            Reportes
          </Link>
        </li>
        <li>
          <Link href="/dashboard/admin/categories" className={buttonVariants({ variant: "outline" })}>
            Categorías
          </Link>
        </li>
        <li>
          <Link href="/dashboard/admin/services" className={buttonVariants({ variant: "outline" })}>
            Servicios
          </Link>
        </li>
        <li>
          <Link href="/dashboard/admin/users" className={buttonVariants({ variant: "outline" })}>
            Usuarios
          </Link>
        </li>
        <li>
          <Link href="/dashboard/admin/operators" className={buttonVariants({ variant: "outline" })}>
            Operadores
          </Link>
        </li>
      </ul>
    </>
  );
}
