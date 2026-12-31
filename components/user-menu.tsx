"use client";

import { useT } from "@/lib/i18n/client";
import Link from "next/link";
import { startTransition } from "react";
import { ChevronsUpDown, Globe, LogOut, UserRound } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";

type Props = {
  name: string;
  email: string;
  role: string;
  /** Server Action de cierre de sesión. */
  logout: () => Promise<void>;
};

export function UserMenu({ name, email, role, logout }: Props) {
  const t = useT();
  const { isMobile, setOpenMobile } = useSidebar();
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" aria-label={t("Menú de tu cuenta")} />}>
            <Avatar>
              <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground">{initials}</AvatarFallback>
            </Avatar>
            <span className="grid flex-1 text-left leading-tight">
              <span className="truncate font-semibold">{name}</span>
              <span className="truncate text-xs text-sidebar-foreground/70 capitalize">{role}</span>
            </span>
            <ChevronsUpDown className="ml-auto" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side={isMobile ? "top" : "right"} align="end" className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="truncate">{email}</DropdownMenuLabel>
              <DropdownMenuItem render={<Link href="/dashboard/profile" onClick={() => setOpenMobile(false)} />}>
                <UserRound />
                {t("Mi perfil")}
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link href="/" />}>
                <Globe />
                {t("Ver sitio público")}
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => startTransition(logout)}>
              <LogOut />
              {t("Cerrar sesión")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
