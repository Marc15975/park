"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { ChevronUp, FerrisWheel } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/catalog", label: "Catálogo" },
  { href: "/login", label: "Iniciar sesión" },
];

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** Menú centrado, como el anterior: franja clara sobre la foto y oscuro al bajar. */
export function PublicNavbar() {
  const pathname = usePathname();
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
          solid ? "bg-[#323232] py-4 shadow-lg" : "bg-white/10 py-6",
        )}
      >
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4">
          <Link href="/" className="flex items-center gap-2 font-(family-name:--font-serif-public) text-2xl font-bold">
            <FerrisWheel className="size-8 text-[#41a451]" />
            Monte Mayor
          </Link>
        <nav className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[15px] leading-[18px] font-medium tracking-wide uppercase">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(
                "transition-colors hover:text-[#41a451] aria-[current=page]:text-[#41a451]",
                href === "/" && "max-sm:hidden",
              )}
            >
              {label}
            </Link>
          ))}
          <Link href="/register" className="rounded-[5px] bg-[#2f7d3b] px-4 py-2.5 transition-colors hover:bg-[#41a451]">
            Crear cuenta
          </Link>
        </nav>
        </div>
      </header>
      {scrolled && (
        <button
          type="button"
          aria-label="Volver arriba"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed right-10 bottom-10 z-20 flex [body:has([data-visit-total])_&]:hidden size-[60px] items-center justify-center rounded-[5px] bg-[#41a451] text-white transition-colors hover:bg-[#323232]"
        >
          <ChevronUp className="size-6" />
        </button>
      )}
    </>
  );
}
