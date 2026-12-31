import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_SESION } from "@/lib/auth/cookie";

// Solo una redirección rápida. La sesión y el rol se comprueban en el servidor.
export function proxy(request: NextRequest) {
  if (!request.cookies.has(COOKIE_SESION)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = { matcher: ["/dashboard/:path*"] };
