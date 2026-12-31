import Link from "next/link";
import { Suspense } from "react";
import { FerrisWheel } from "lucide-react";
import { GlobalModal } from "@/components/modals/global-modal";
import { NavMenu } from "@/components/nav-menu";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { requireUser } from "@/lib/auth/dal";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { logout } from "./actions";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="h-14 justify-center border-b">
          <Link href="/dashboard" className="flex items-center gap-2 px-2 font-heading text-lg font-bold">
            <FerrisWheel className="size-6 text-[#41a451]" />
            Monte Mayor
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <Suspense fallback={<p className="p-4 text-sm">Cargando…</p>}>
            <Menu />
          </Suspense>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="min-w-0">
        <header className="flex h-14 items-center gap-3 border-b bg-card px-4">
          <SidebarTrigger />
          <Suspense>
            <Account />
          </Suspense>
        </header>
        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <Suspense fallback={<p>Cargando…</p>}>{children}</Suspense>
        </div>
      </SidebarInset>
      <Suspense>
        <GlobalModal />
      </Suspense>
    </SidebarProvider>
  );
}

async function Menu() {
  const user = await requireUser();
  return <NavMenu role={user.role} />;
}

async function Account() {
  const user = await requireUser();
  return (
    <form action={logout} className="ml-auto flex items-center gap-3 text-sm">
      <Link href="/dashboard/profile" className={buttonVariants({ variant: "ghost", size: "sm" })}>
        {user.firstName} · {ROLE_LABELS[user.role]}
      </Link>
      <Button type="submit" variant="outline" size="sm">
        Salir
      </Button>
    </form>
  );
}
