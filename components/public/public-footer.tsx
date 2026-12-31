import { getT } from "@/lib/i18n/server";
import Link from "next/link";
import { FerrisWheel } from "lucide-react";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth/dal";

const COLUMNS = [
  {
    title: "Parque",
    links: [
      { href: "/", label: "Inicio" },
      { href: "/catalog", label: "Catálogo" },
      { href: "/#visit", label: "Arma tu visita" },
    ],
  },
] as const;

const GUEST_LINKS = [
  { href: "/login", label: "Iniciar sesión" },
  { href: "/register", label: "Crear cuenta" },
  { href: "/dashboard/my-purchases", label: "Mis compras" },
] as const;

const MEMBER_LINKS = [
  { href: "/dashboard", label: "Mi panel" },
  { href: "/dashboard/profile", label: "Mi perfil" },
] as const;

// Iconos propios: la librería de iconos no incluye marcas.
const SOCIAL = [
  { label: "Facebook", href: "#", path: "M14 8h3V4h-3c-2.8 0-4.5 1.9-4.5 4.6V11H7v4h2.5v7h4v-7H17l.6-4h-4.1V9c0-.6.2-1 .5-1Z" },
  { label: "Instagram", href: "#", path: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm4 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4.5-3.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" },
  { label: "Twitter", href: "#", path: "M22 6c-.8.4-1.6.6-2.4.7a4 4 0 0 0 1.8-2.2 8 8 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 5a4 4 0 0 0 1.3 5.4 4 4 0 0 1-1.9-.5 4 4 0 0 0 3.3 4 4 4 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.8A8.3 8.3 0 0 1 2 18.5 11.6 11.6 0 0 0 20 8.8v-.5A8 8 0 0 0 22 6Z" },
  // El mismo enlace que tenía el sistema anterior.
  { label: "YouTube", href: "https://youtu.be/dQw4w9WgXcQ", path: "M22 12c0 2-.2 3.4-.4 4.3a2.6 2.6 0 0 1-1.8 1.8c-1.6.4-7.8.4-7.8.4s-6.2 0-7.8-.4a2.6 2.6 0 0 1-1.8-1.8C2.2 15.400 2 14 2 12s.2-3.4.4-4.3a2.6 2.6 0 0 1 1.8-1.8c1.600-.4 7.8-.4 7.8-.4s6.200 0 7.8.4a2.6 2.6 0 0 1 1.800 1.8c.2.9.4 2.3.4 4.3ZM10 15.200 15.200 12 10 8.800v6.4Z" },
];

type Column = (typeof COLUMNS)[number]["title"] | "Tu cuenta";
type FooterLink = (typeof COLUMNS)[number]["links"][number] | (typeof GUEST_LINKS)[number] | (typeof MEMBER_LINKS)[number];

async function FooterColumn({ title, links }: { title: Column; links: readonly FooterLink[] }) {
  const t = await getT();
  return (
    <nav aria-label={t(title)}>
      <h2 className="font-heading font-semibold">{t(title)}</h2>
      <ul className="mt-4 space-y-3 text-sm font-light text-white/70">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="transition-colors hover:text-[#c79be8]">
              {t(label)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

async function AccountColumn() {
  return <FooterColumn title="Tu cuenta" links={(await getCurrentUser()) ? MEMBER_LINKS : GUEST_LINKS} />;
}

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function PublicFooter() {
  const t = await getT();
  const year = await currentYear();
  return (
    <footer className="border-t-4 border-[#6d3a8c] bg-[#1f1938] px-4 text-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="flex items-center gap-2 font-heading text-2xl font-bold">
            <FerrisWheel className="size-8 text-[#c79be8]" />
            Monte Mayor
          </p>
          <p className="mt-4 max-w-xs text-sm font-light text-white/70">
            {t("Entradas y servicios del parque de atracciones, en línea y en caja.")}
          </p>
          <ul className="mt-6 flex gap-3">
            {SOCIAL.map(({ label, href, path }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-sm bg-white/10 transition-colors hover:bg-[#8b52ad]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
                    <path d={path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {COLUMNS.map((column) => (
          <FooterColumn key={column.title} {...column} />
        ))}
        <Suspense fallback={<div />}>
          <AccountColumn />
        </Suspense>
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-col gap-2 border-t border-white/10 pt-6 pb-20 text-xs font-light text-white/50 sm:flex-row sm:justify-between">
        <p>© {year} Monte Mayor. {t("Todos los derechos reservados.")}</p>
        <p>{t("Proyecto de portafolio. Las ventas son de prueba.")}</p>
      </div>
    </footer>
  );
}
