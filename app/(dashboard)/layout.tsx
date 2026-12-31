import Link from "next/link";
import { Suspense } from "react";
import { GlobalModal } from "@/components/modals/global-modal";
import { Button, buttonVariants } from "@/components/ui/button";
import { requireUser } from "@/lib/auth/dal";
import { ROLE_LABELS, SECTIONS, sectionsFor } from "@/lib/auth/roles";
import { logout } from "./actions";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex flex-wrap items-center gap-4 border-b px-6 py-3">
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
      <Suspense>
        <GlobalModal />
      </Suspense>
    </div>
  );
}

// El menú solo oculta enlaces. Cada página comprueba el permiso por su cuenta.
async function Menu() {
  const user = await requireUser();
  return (
    <>
      <nav className="flex gap-1">
        {sectionsFor(user.role).map((path) => (
          <Link key={path} href={path} className={buttonVariants({ variant: "ghost", size: "sm" })}>
            {SECTIONS[path].title}
          </Link>
        ))}
      </nav>
      <form action={logout} className="ml-auto flex items-center gap-3 text-sm">
        <Link href="/dashboard/profile" className={buttonVariants({ variant: "ghost", size: "sm" })}>
          {user.firstName} · {ROLE_LABELS[user.role]}
        </Link>
        <Button type="submit" variant="outline" size="sm">
          Salir
        </Button>
      </form>
    </>
  );
}
