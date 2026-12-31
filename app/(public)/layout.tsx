import { PublicFooter } from "@/components/public/public-footer";
import { PublicNavbar } from "@/components/public/public-navbar";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    // Colores fijos: la portada se ve igual con el sistema en modo claro u oscuro.
    <div className="theme-light flex flex-1 flex-col bg-[#f5f5f5] text-[#151515] [color-scheme:light]">
      <PublicNavbar />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
