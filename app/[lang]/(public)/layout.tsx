import { Suspense } from "react";
import { PublicFooter } from "@/components/public/public-footer";
import { PublicNavbar } from "@/components/public/public-navbar";
import { SessionNavbar } from "@/components/public/session-navbar";
import { logoutHere } from "./actions";

export default function PublicLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    // Colores fijos: la portada se ve igual con el sistema en modo claro u oscuro.
    <div className="theme-light flex flex-1 flex-col bg-[#f6f4f9] text-[#151515] [color-scheme:light]">
      {/* El menú lee la URL: en rutas con parámetros, como la verificación, necesita Suspense. */}
      <Suspense>
        {/* La sesión se lee aparte: mientras llega, el menú sale sin las opciones de cuenta. */}
        <Suspense fallback={<PublicNavbar />}>
          <SessionNavbar logout={logoutHere} />
        </Suspense>
      </Suspense>
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
