"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  const item = ({ href, label, icon: Icon }: { href: string; label: string; icon: React.ComponentType }) => {
    const active = pathname === href || (href !== HOME.href && pathname.startsWith(`${href}/`));
    return (
      <SidebarMenuItem key={href}>
        <SidebarMenuButton
          isActive={active}
          // Con el menú reducido a iconos, el nombre aparece al pasar el ratón.
          tooltip={label}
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
          <span>{label}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

  return (
    <nav aria-label="Principal">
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
              {group.label}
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
