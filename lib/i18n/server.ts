import "server-only";
import { cookies } from "next/headers";
import { lang } from "next/root-params";
import { LOCALE_COOKIE, toLocale } from "./config";
import { translator } from "./translate";

/** En páginas y layouts: el idioma viene de la ruta interna `app/[lang]`. */
export const getLocale = async () => toLocale(await lang());
export const getT = async () => translator(await getLocale());

/** En Server Actions y Route Handlers, que no tienen ese parámetro: se lee la cookie. */
export const getRequestLocale = async () => toLocale((await cookies()).get(LOCALE_COOKIE)?.value);
