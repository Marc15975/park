import { ThemeSwitcher } from "@/components/theme-switcher";
import { LanguageSwitcher } from "@/components/language-switcher";
import type { TextKey } from "@/lib/i18n/translate";
import { getT } from "@/lib/i18n/server";
import { LoadingText } from "@/components/loading-text";
import Link from "next/link";
import { Suspense } from "react";
import { FerrisWheel } from "lucide-react";
import { AppSidebarProvider } from "@/components/app-sidebar-provider";
import { GlobalModal } from "@/components/modals/global-modal";
import { NavMenu } from "@/components/nav-menu";
import { PageBreadcrumb } from "@/components/page-breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { UserMenu } from "@/components/user-menu";
import { requireUser } from "@/lib/auth/dal";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { logout } from "./actions";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const t = await getT();
  return (
    <TooltipProvider>
      <AppSidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarHeader className="border-b">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" render={<Link href="/dashboard" />}>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                    <FerrisWheel className="size-5" />
                  </span>
                  <span className="grid leading-tight">
                    <span className="font-heading text-base font-bold">Monte Mayor</span>
                    <span className="text-xs text-sidebar-foreground/70">{t("Parque de atracciones")}</span>
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <Suspense fallback={<LoadingText className="p-4 text-sm" />}>
              <Menu />
            </Suspense>
          </SidebarContent>
          <SidebarFooter className="border-t">
            <Suspense>
              <Account />
            </Suspense>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset className="min-w-0">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b bg-card px-4">
            <SidebarTrigger />
            <Separator orientation="vertical" className="my-4" />
            <Suspense>
              <PageBreadcrumb />
            </Suspense>
            <div className="ml-auto flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>
          </header>
          <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
            <Suspense fallback={<LoadingText />}>{children}</Suspense>
          </div>
        </SidebarInset>
        <Suspense>
          <GlobalModal />
        </Suspense>
      </AppSidebarProvider>
    </TooltipProvider>
  );
}

async function Menu() {
  const user = await requireUser();
  return <NavMenu role={user.role} />;
}

async function Account() {
  const t = await getT();
  const user = await requireUser();
  return (
    <UserMenu
      name={`${user.firstName} ${user.lastName ?? ""}`.trim()}
      email={user.email ?? ""}
      role={t(ROLE_LABELS[user.role] as TextKey)}
      logout={logout}
    />
  );
}
