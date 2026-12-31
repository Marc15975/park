"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import { useSidebarStore } from "@/lib/stores/sidebar-store";

export function AppSidebarProvider({ children }: { children: React.ReactNode }) {
  const { open, setOpen } = useSidebarStore();
  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
      {children}
    </SidebarProvider>
  );
}
