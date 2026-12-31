"use client";

import type { TextKey } from "@/lib/i18n/translate";
import { useCleanPathname, useT } from "@/lib/i18n/client";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { navigationFor } from "@/lib/navigation";

// Solo nombres de secciones: la lista completa no da acceso a nada.
const SECTIONS = navigationFor("ADMIN").flatMap((group) => group.items);
const EXTRA = [
  { href: "/dashboard/buy", label: "Comprar" },
  { href: "/dashboard/profile", label: "Mi perfil" },
  { href: "/dashboard/receipts", label: "Comprobante" },
  { href: "/dashboard/admin", label: "Administración" },
  { href: "/dashboard/cashier", label: "Caja" },
];

export function PageBreadcrumb() {
  const t = useT();
  const pathname = useCleanPathname();
  const current = [...SECTIONS, ...EXTRA].find(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  );

  return (
    <Breadcrumb aria-label={t("Ruta de navegación")}>
      <BreadcrumbList>
        <BreadcrumbItem>
          {current ? (
            <BreadcrumbLink render={<Link href="/dashboard" />}>{t("Inicio")}</BreadcrumbLink>
          ) : (
            <BreadcrumbPage>{t("Inicio")}</BreadcrumbPage>
          )}
        </BreadcrumbItem>
        {current && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{t(current.label as TextKey)}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
