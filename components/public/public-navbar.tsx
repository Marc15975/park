"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { FerrisWheel } from "lucide-react";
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

/** Transparente sobre la foto de la portada; oscuro al bajar y en las demás páginas. */
export function PublicNavbar() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 46,
    () => false,
  );
  const solid = scrolled || pathname !== "/";

  return (
    <header
      className={cn("fixed inset-x-0 top-0 z-20 text-white transition-all", solid && "bg-[#323232] shadow-lg")}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-5 transition-all sm:px-8",
          solid ? "py-4" : "py-4 sm:py-8",
        )}
      >
        <Link href="/" className="flex items-center gap-2 font-(family-name:--font-serif-public) text-2xl font-bold">
          <FerrisWheel className="size-8 text-[#41a451]" />
          Monte Mayor
        </Link>
        <nav className="flex gap-6 text-[15px] font-medium tracking-wide uppercase">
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
      </div>
    </header>
  );
}
