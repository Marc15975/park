import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/cookie";
import { LOCALE_COOKIE, toLocale } from "@/lib/i18n/config";

/** Archivos que genera un Route Handler: no tienen versión por idioma. */
const FILES = /^\/dashboard\/(receipts\/[^/]+\/pdf|admin\/reports\/export)\/?$/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Solo una redirección rápida. La sesión y el rol se comprueban en el servidor.
  if (/^\/dashboard(\/|$)/.test(pathname) && !request.cookies.has(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (FILES.test(pathname)) return;

  // La dirección que ve el usuario no cambia: por dentro se sirve `app/[lang]`.
  const url = request.nextUrl.clone();
  url.pathname = `/${toLocale(request.cookies.get(LOCALE_COOKIE)?.value)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!_next/|uploads/|home/|icon\\.svg).*)"] };
