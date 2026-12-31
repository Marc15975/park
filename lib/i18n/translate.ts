import type { Locale } from "./config";
import { en } from "./en";

/** Cada texto se identifica por su versión en español. */
export type TextKey = keyof typeof en;
type Vars = Record<string, string | number>;

/** Para textos que llegan como dato (mensajes de validación, menú). Si falta, queda en español. */
export function translate(locale: Locale, text: string, vars: Vars = {}) {
  const template = locale === "en" ? ((en as Record<string, string>)[text] ?? text) : text;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => String(vars[name] ?? match));
}

/** Para textos escritos en el código: TypeScript exige que tengan traducción. */
export const translator = (locale: Locale) => (text: TextKey, vars?: Vars) => translate(locale, text, vars);
