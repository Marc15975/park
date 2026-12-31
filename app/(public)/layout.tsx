import { Poppins, PT_Serif } from "next/font/google";
import { PublicFooter } from "@/components/public/public-footer";
import { PublicNavbar } from "@/components/public/public-navbar";

// Las tipografías del sistema anterior, solo para las páginas públicas.
const poppins = Poppins({ variable: "--font-sans-public", subsets: ["latin"], weight: ["300", "400", "500", "600"] });
const ptSerif = PT_Serif({ variable: "--font-serif-public", subsets: ["latin"], weight: ["400", "700"] });

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    // Colores fijos: la portada se ve igual con el sistema en modo claro u oscuro.
    <div
      className={`${poppins.variable} ${ptSerif.variable} flex flex-1 flex-col bg-[#f5f5f5] font-(family-name:--font-sans-public) text-[#151515] [color-scheme:light]`}
    >
      <PublicNavbar />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
