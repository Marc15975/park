"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, startTransition, useCallback, useContext, useEffect, useMemo } from "react";
import { DEFAULT_LOCALE, LOCALE_COOKIE, stripLocale, type Locale } from "./config";
import { translate, translator } from "./translate";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

/** Lo que se ve antes de cambiar de idioma, para dejarlo igual después. */
let saved: { scroll: number; fields: [name: string, value: string][] } | null = null;

const formFields = () =>
  [...document.querySelectorAll<HTMLInputElement>("form input[name]")].filter(
    (input) => !["file", "hidden", "checkbox", "radio"].includes(input.type) && input.checkVisibility(),
  );

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  // Al cambiar de idioma React vuelve a montar la página: se perdería la posición y lo escrito.
  useEffect(() => {
    if (!saved) return;
    const { scroll, fields } = saved;
    saved = null;
    requestAnimationFrame(() => {
      const values = new Map(fields);
      for (const input of formFields()) input.value = values.get(input.name) ?? input.value;
      window.scrollTo({ top: scroll, behavior: "instant" });
    });
  }, [locale]);

  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

export const useLocale = () => useContext(LocaleContext);

export function useT() {
  const locale = useLocale();
  return useMemo(() => translator(locale), [locale]);
}

/** Traduce mensajes que devuelve el servidor, como los errores de un formulario. */
export function useMessage() {
  const locale = useLocale();
  return useCallback((text: string) => translate(locale, text), [locale]);
}

/** La ruta que ve el usuario: en el servidor `usePathname` incluye el idioma. */
export const useCleanPathname = () => stripLocale(usePathname());

/** Cambia el idioma sin recargar: guarda la cookie y vuelve a pedir la página al servidor. */
export function useChangeLocale() {
  const router = useRouter();
  return (locale: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
    saved = { scroll: window.scrollY, fields: formFields().map((input) => [input.name, input.value]) };
    startTransition(() => router.refresh());
  };
}
