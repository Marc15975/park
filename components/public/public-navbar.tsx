"use client";

import { LanguageSwitcher } from "@/components/language-switcher";
import { useCleanPathname, useT } from "@/lib/i18n/client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ChevronUp, FerrisWheel } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/catalog", label: "Catálogo" },
  { href: "/login", label: "Iniciar sesión" },
] as const;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** Menú centrado, como el anterior: franja clara sobre la foto y oscuro al bajar. */
export function PublicNavbar() {
  const t = useT();
  const pathname = useCleanPathname();
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 46,
    () => false,
  );
  const solid = scrolled || pathname !== "/";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-20 text-white transition-all",
          solid ? "bg-[#1f1938] py-4 shadow-lg" : "bg-white/10 py-6",
        )}
      >
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4">
          <Link href="/" className="flex items-center gap-2 font-heading text-2xl font-bold">
            <FerrisWheel className="size-8 text-[#c79be8]" />
            Monte Mayor
          </Link>
        <nav className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[15px] leading-[18px] font-medium">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(
                "transition-colors hover:text-[#c79be8] aria-[current=page]:text-[#c79be8]",
                href === "/" && "max-sm:hidden",
              )}
            >
              {t(label)}
            </Link>
          ))}
          <Link href="/register" className="rounded-sm bg-[#6d3a8c] px-4 py-2.5 transition-colors hover:bg-[#8b52ad]">
            {t("Crear cuenta")}
          </Link>
          <LanguageSwitcher />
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
