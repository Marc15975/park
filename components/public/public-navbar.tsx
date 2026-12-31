"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { ChevronUp } from "lucide-react";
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
          solid ? "bg-[#323232] py-5 shadow-lg" : "bg-white/10 py-9",
        )}
      >
        <nav className="flex flex-wrap justify-center gap-x-10 gap-y-2 px-4 text-[15px] leading-[18px] font-medium tracking-wide uppercase">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="transition-colors hover:text-[#41a451] aria-[current=page]:text-[#41a451]"
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>
      {scrolled && (
        <button
          type="button"
          aria-label="Volver arriba"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed right-10 bottom-10 z-20 flex size-[60px] items-center justify-center rounded-[5px] bg-[#41a451] text-white transition-colors hover:bg-[#323232]"
        >
          <ChevronUp className="size-6" />
        </button>
      )}
    </>
  );
}
