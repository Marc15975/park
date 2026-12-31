"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useMemo } from "react";
import { DEFAULT_LOCALE, LOCALE_COOKIE, stripLocale, type Locale } from "./config";
import { translate, translator } from "./translate";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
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

export function changeLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
  // Recarga completa: así no queda ninguna página guardada en el idioma anterior.
  window.location.reload();
}
