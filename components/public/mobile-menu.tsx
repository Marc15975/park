"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { startTransition } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeOptions } from "@/components/theme-switcher";
import { useChangeLocale, useCleanPathname, useLocale, useT } from "@/lib/i18n/client";
import { LOCALES, toLocale } from "@/lib/i18n/config";
import type { TextKey } from "@/lib/i18n/translate";

const NAMES = { es: "Español", en: "English" };
const ACTION = "mt-1 justify-center bg-primary px-2 py-2.5 font-medium text-primary-foreground";

/** En pantallas pequeñas, las opciones del menú público van en un desplegable. */
type Props = {
  links: readonly { href: string; label: TextKey }[];
  signedIn?: boolean;
  logout?: () => Promise<void>;
};

export function MobileMenu({ links, signedIn, logout }: Props) {
  const t = useT();
  const pathname = useCleanPathname();
  const locale = useLocale();
  const changeLocale = useChangeLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t("Abrir menú")}
        className="flex size-10 items-center justify-center rounded-sm border border-white/30 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-ring aria-expanded:bg-white/10 md:hidden"
      >
        <Menu className="size-6" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-56">
        {links.map(({ href, label }) => (
          <DropdownMenuItem
            key={href}
            render={<Link href={href} />}
            aria-current={pathname === href ? "page" : undefined}
            className="px-2 py-2.5 aria-[current=page]:font-semibold aria-[current=page]:text-primary"
          >
            {t(label)}
          </DropdownMenuItem>
        ))}
        {signedIn === false && (
          <DropdownMenuItem render={<Link href="/register" />} className={ACTION}>
            {t("Crear cuenta")}
          </DropdownMenuItem>
        )}
        {signedIn && logout && (
          <DropdownMenuItem onClick={() => startTransition(logout)} className={ACTION}>
            {t("Cerrar sesión")}
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Idioma / Language</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={locale} onValueChange={(value) => changeLocale(toLocale(value))}>
            {LOCALES.map((option) => (
              <DropdownMenuRadioItem key={option} value={option} lang={option} closeOnClick className="py-2">
                {NAMES[option]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <ThemeOptions />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
