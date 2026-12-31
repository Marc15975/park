"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const current = [...SECTIONS, ...EXTRA].find(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  );

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          {current ? (
            <BreadcrumbLink render={<Link href="/dashboard" />}>Inicio</BreadcrumbLink>
          ) : (
            <BreadcrumbPage>Inicio</BreadcrumbPage>
          )}
        </BreadcrumbItem>
        {current && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{current.label}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
