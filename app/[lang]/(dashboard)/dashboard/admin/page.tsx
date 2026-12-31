import { getT } from "@/lib/i18n/server";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { requireAccess } from "@/lib/auth/dal";

export default async function AdminPage() {
  const t = await getT();
  await requireAccess("/dashboard/admin");
  return (
    <>
      <h1 className="text-2xl font-semibold">{t("Administración")}</h1>
      <ul className="mt-4 flex flex-col gap-2">
        <li>
          <Link href="/dashboard/admin/reports" className={buttonVariants({ variant: "outline" })}>
            {t("Reportes")}
          </Link>
        </li>
        <li>
          <Link href="/dashboard/admin/categories" className={buttonVariants({ variant: "outline" })}>
            {t("Categorías")}
          </Link>
        </li>
        <li>
          <Link href="/dashboard/admin/services" className={buttonVariants({ variant: "outline" })}>
            {t("Servicios")}
          </Link>
        </li>
        <li>
          <Link href="/dashboard/admin/users" className={buttonVariants({ variant: "outline" })}>
            {t("Usuarios")}
          </Link>
        </li>
        <li>
          <Link href="/dashboard/admin/operators" className={buttonVariants({ variant: "outline" })}>
            {t("Operadores")}
          </Link>
        </li>
      </ul>
    </>
  );
}
