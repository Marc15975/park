import Link from "next/link";
import { Suspense } from "react";
import { exigirUsuario } from "@/lib/auth/dal";
import { SECCIONES, seccionesDe } from "@/lib/auth/roles";
import { cerrarSesion } from "./actions";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex flex-wrap items-center gap-4 border-b border-foreground/15 px-6 py-3">
        <Link href="/dashboard" className="font-semibold">
          Monte Mayor
        </Link>
        <Suspense fallback={<span className="text-sm">Cargando…</span>}>
          <Menu />
        </Suspense>
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-8">
        <Suspense fallback={<p>Cargando…</p>}>{children}</Suspense>
      </main>
    </div>
  );
}

// El menú solo oculta enlaces. Cada página comprueba el permiso por su cuenta.
async function Menu() {
  const usuario = await exigirUsuario();
  return (
    <>
      <nav className="flex gap-4 text-sm">
        {seccionesDe(usuario.rol).map((ruta) => (
          <Link key={ruta} href={ruta} className="underline-offset-4 hover:underline">
            {SECCIONES[ruta].titulo}
          </Link>
        ))}
      </nav>
      <form action={cerrarSesion} className="ml-auto flex items-center gap-3 text-sm">
        <span>
          {usuario.nombre} · {usuario.rol.toLowerCase()}
        </span>
        <button className="rounded-md border border-foreground/25 px-3 py-1">Salir</button>
      </form>
    </>
  );
}
