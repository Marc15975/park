"use client";

import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { MobileMenu } from "@/components/public/mobile-menu";
import { useCleanPathname, useT } from "@/lib/i18n/client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ChevronUp, FerrisWheel } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/catalog", label: "Catálogo" },
] as const;

const GUEST_LINKS = [...LINKS, { href: "/login", label: "Iniciar sesión" }] as const;
const MEMBER_LINKS = [...LINKS, { href: "/dashboard", label: "Mi panel" }] as const;

type Props = {
  /** Sin valor mientras no se sabe si hay sesión. */
  signedIn?: boolean;
  /** Server Action de cierre de sesión. */
  logout?: () => Promise<void>;
};

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** Menú centrado, como el anterior: franja clara sobre la foto y oscuro al bajar. */
export function PublicNavbar({ signedIn, logout }: Props) {
  const t = useT();
  const pathname = useCleanPathname();
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 46,
    () => false,
  );
  const solid = scrolled || pathname !== "/";
  const links = signedIn === undefined ? LINKS : signedIn ? MEMBER_LINKS : GUEST_LINKS;
  const button = "rounded-sm bg-[#6d3a8c] px-4 py-2.5 transition-colors hover:bg-[#8b52ad]";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-20 text-white transition-all",
          solid ? "bg-[#1f1938] py-4 shadow-lg" : "bg-white/10 py-6",
        )}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4">
          <Link href="/" className="flex items-center gap-2 font-heading text-2xl font-bold">
            <FerrisWheel className="size-8 text-[#c79be8]" />
            Monte Mayor
          </Link>
        <MobileMenu links={links} signedIn={signedIn} logout={logout} />
        <nav className="flex items-center gap-x-8 text-[15px] leading-[18px] font-medium max-md:hidden">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="transition-colors hover:text-[#c79be8] aria-[current=page]:text-[#c79be8]"
            >
              {t(label)}
            </Link>
          ))}
          {signedIn === false && (
            <Link href="/register" className={button}>
              {t("Crear cuenta")}
            </Link>
          )}
          {signedIn && (
            <form action={logout}>
              <button type="submit" className={button}>
                {t("Cerrar sesión")}
              </button>
            </form>
          )}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
        </nav>
        </div>
      </header>
      {scrolled && (
        <button
          type="button"
          aria-label={t("Volver arriba")}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed right-5 bottom-5 z-20 flex [body:has([data-visit-total])_&]:hidden size-11 items-center justify-center rounded-sm bg-[#c79be8] text-white transition-colors hover:bg-[#1f1938]"
        >
          <ChevronUp className="size-6" />
        </button>
      )}
    </>
  );
}
