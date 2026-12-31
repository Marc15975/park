import { ThemeSwitcher } from "@/components/theme-switcher";
import { LanguageSwitcher } from "@/components/language-switcher";
import { getT } from "@/lib/i18n/server";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, FerrisWheel, ReceiptText, Ticket } from "lucide-react";
import { HERO_IMAGE } from "@/lib/home-images";

const HIGHLIGHTS = [
  { icon: Ticket, text: "Atracciones y entradas en un solo lugar" },
  { icon: ReceiptText, text: "Tus comprobantes siempre a mano, en PDF" },
] as const;

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const t = await getT();
  return (
    <main className="grid flex-1 bg-card lg:grid-cols-2">
      {/* En el móvil este panel se oculta: queda solo el formulario. */}
      <aside className="relative hidden overflow-hidden bg-[#171231] text-white lg:flex lg:flex-col lg:justify-between">
        <Image src={HERO_IMAGE} alt="" fill loading="eager" unoptimized className="object-cover object-[75%]" />
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-black/70" />
        <Link href="/" className="relative flex items-center gap-2 p-10 font-heading text-2xl font-bold">
          <FerrisWheel className="size-8 text-[#c79be8]" />
          Monte Mayor
        </Link>
        <div className="relative p-10">
          <p className="max-w-md font-heading text-4xl leading-tight font-bold">{t("La diversión empieza aquí.")}</p>
          <ul className="mt-6 space-y-3 text-sm text-white/90">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-sm bg-[#6d3a8c]">
                  <Icon className="size-4" />
                </span>
                {t(text)}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <section className="relative flex flex-col px-5 py-6 sm:px-10">
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
        <Link href="/" className="flex items-center gap-2 self-start text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" />
          {t("Volver al inicio")}
        </Link>
        <div className="m-auto w-full max-w-md py-10">
          <div className="mb-8 flex items-center gap-2 font-heading text-xl font-bold lg:hidden">
            <FerrisWheel className="size-7 text-primary" />
            Monte Mayor
          </div>
          {children}
        </div>
      </section>
    </main>
  );
}
