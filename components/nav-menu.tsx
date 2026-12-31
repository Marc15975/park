"use client";

import type { TextKey } from "@/lib/i18n/translate";
import { useCleanPathname, useT } from "@/lib/i18n/client";
import Link from "next/link";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import type { Role } from "@/generated/prisma/enums";
import { HOME, navigationFor } from "@/lib/navigation";

export function NavMenu({ role }: { role: Role }) {
  const t = useT();
  const pathname = useCleanPathname();
  const { setOpenMobile } = useSidebar();

  const item = ({ href, label, icon: Icon }: { href: string; label: string; icon: React.ComponentType }) => {
    const active = pathname === href || (href !== HOME.href && pathname.startsWith(`${href}/`));
    return (
      <SidebarMenuItem key={href}>
        <SidebarMenuButton
          isActive={active}
          // Con el menú reducido a iconos, el nombre aparece al pasar el ratón.
          tooltip={t(label as TextKey)}
          className="data-active:bg-sidebar-primary data-active:text-sidebar-primary-foreground"
          // En el móvil el menú es un panel: se cierra al elegir.
          render={
            <Link
              href={href}
              onClick={() => setOpenMobile(false)}
              aria-current={active ? "page" : undefined}
            />
          }
        >
          <Icon />
          <span>{t(label as TextKey)}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

  return (
    <nav aria-label={t("Principal")}>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>{item(HOME)}</SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      {navigationFor(role).map((group) => (
        <SidebarGroup key={group.href}>
          {/* Con un solo enlace, el título lo repetiría. */}
          {group.items.length > 1 && (
            <SidebarGroupLabel render={<Link href={group.href} onClick={() => setOpenMobile(false)} />}>
              {t(group.label as TextKey)}
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>{group.items.map(item)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </nav>
  );
}
