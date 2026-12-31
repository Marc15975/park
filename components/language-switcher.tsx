"use client";

import { useChangeLocale, useLocale } from "@/lib/i18n/client";
import { LOCALES } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

const NAMES = { es: "Español", en: "English" };

export function LanguageSwitcher({ className }: { className?: string }) {
  const current = useLocale();
  const changeLocale = useChangeLocale();
  return (
    <div role="group" aria-label="Idioma / Language" className={cn("flex gap-1 text-xs font-semibold", className)}>
      {LOCALES.map((locale) => (
        <button
          key={locale}
          type="button"
          lang={locale}
          title={NAMES[locale]}
          aria-pressed={locale === current}
          onClick={() => locale !== current && changeLocale(locale)}
          className="rounded-sm px-2 py-1 uppercase opacity-60 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-current/10 aria-pressed:opacity-100"
        >
          {locale}
        </button>
      ))}
    </div>
  );
}
