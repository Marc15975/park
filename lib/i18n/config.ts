export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";
/** Cookie con el idioma elegido. La lee el Proxy para servir las páginas en ese idioma. */
export const LOCALE_COOKIE = "lang";

export const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale);
export const toLocale = (value: unknown): Locale => (isLocale(value) ? value : DEFAULT_LOCALE);

/** La ruta sin el idioma que el Proxy antepone por dentro. */
export const stripLocale = (pathname: string) => pathname.replace(/^\/(es|en)(?=\/|$)/, "") || "/";
