import { getT } from "@/lib/i18n/server";
import { LoadingText } from "@/components/loading-text";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { QrCode, ReceiptText, Ticket, UserPlus } from "lucide-react";
import { Attractions, ParkFigures } from "@/components/public/park-sections";
import { ABOUT_IMAGE, HERO_IMAGE } from "@/lib/home-images";

const serif = "font-heading font-bold";
const button = "rounded-sm px-7 py-3.5 text-sm font-medium transition-colors";

const STEPS = [
  { icon: UserPlus, title: "Crea tu cuenta", text: "Regístrate gratis con tu correo." },
  { icon: Ticket, title: "Compra tus entradas", text: "En línea con pago simulado, o en caja con tu nombre o carnet." },
  { icon: ReceiptText, title: "Guarda tu comprobante", text: "Revísalo y descárgalo en PDF desde «Mis compras»." },
] as const;

const HIGHLIGHTS = [
  { icon: Ticket, title: "En línea o en caja", text: "Compra desde tu cuenta o directamente en el parque." },
  { icon: QrCode, title: "Comprobante con QR", text: "Cada venta se puede verificar al escanearlo." },
] as const;

export default async function Home() {
  const t = await getT();
  return (
    <>
      <section className="relative flex h-svh min-h-[38rem] items-center justify-center overflow-hidden bg-[#171231] px-4 pt-20 pb-24 text-center text-white">
        <Image src={HERO_IMAGE} alt="" fill loading="eager" fetchPriority="high" unoptimized className="object-cover" />
        <div className="relative">
          <h1 className={`${serif} text-4xl tracking-tight [text-shadow:0_4px_12px_rgb(0_0_0/0.3)] sm:text-6xl lg:text-[80px]`}>
            {t("Bienvenido")}
          </h1>
          <div className="mx-auto mt-7 mb-5 h-[3px] w-[60px] bg-[#c79be8]" />
          <p className="mx-auto max-w-[550px] text-lg leading-[30px] font-light">
            {t("Al sistema de venta de entradas para parques de atracción más chévere en Bolivia.")}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a href="#visit" className={`${button} bg-[#6d3a8c] hover:bg-[#8b52ad]`}>
              {t("Arma tu visita")}
            </a>
            <Link href="/catalog" className={`${button} border border-white/70 hover:bg-white hover:text-[#151515]`}>
              {t("Ver catálogo")}
            </Link>
          </div>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-24 max-w-[1200px] px-4">
        <div className="rounded-md bg-card px-4 py-10 text-center shadow-[0_20px_40px_rgb(0_0_0/0.15)]">
          <h2 className={`${serif} text-4xl tracking-tight sm:text-6xl`}>Monte Mayor</h2>
          <Suspense>
            <ParkFigures />
          </Suspense>
        </div>
      </div>

      <section id="visit" className="mx-auto max-w-[1200px] scroll-mt-20 px-4 pt-24">
        <h2 className={`${serif} text-center text-3xl sm:text-[45px]`}>{t("Arma tu visita")}</h2>
        <p className="mt-3 text-center font-light text-muted-foreground">
          {t("Elige lo que quieres disfrutar y mira cuánto te costará.")}
        </p>
        <Suspense fallback={<LoadingText className="mt-8 text-center" />}>
          <Attractions />
        </Suspense>
      </section>

      <section className="mt-24 bg-card py-20">
        <div className="mx-auto max-w-[1200px] px-4">
          <h2 className={`${serif} text-center text-3xl sm:text-[45px]`}>{t("Cómo funciona")}</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="reveal text-center">
                <span className="relative mx-auto flex size-20 items-center justify-center rounded-full bg-background text-primary">
                  <Icon className="size-9" />
                  <span className="absolute -top-1 -right-1 flex size-7 items-center justify-center rounded-full bg-[#1f1938] text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                </span>
                <h3 className={`${serif} mt-5 text-xl`}>{t(title)}</h3>
                <p className="mx-auto mt-2 max-w-64 text-sm font-light text-muted-foreground">{t(text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="reveal mx-auto grid max-w-[1200px] items-center gap-12 px-4 py-24 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          {/* Marco desplazado detrás de la ilustración. */}
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-md bg-[#c79be8]/40" />
          <Image
            src={ABOUT_IMAGE}
            alt={t("Carrusel iluminado al atardecer")}
            width={800}
            height={640}
            unoptimized
            className="relative h-auto w-full rounded-md shadow-xl"
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-primary">{t("Quiénes somos")}</p>
          <h2 className={`${serif} mt-2 text-3xl tracking-tight sm:text-[45px]`}>{t("Sobre Nosotros")}</h2>
          <p className="mt-5 text-lg leading-8 font-light text-muted-foreground">
            {t("Somos un grupo de desarrolladores humildes con una gran ambición, dispuestos a mejorar, con la intención de innovar en el ámbito tecnológico.")}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-md border bg-card p-5">
                <span className="flex size-10 items-center justify-center rounded-sm bg-accent text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className={`${serif} mt-3`}>{t(title)}</h3>
                <p className="mt-1 text-sm font-light text-muted-foreground">{t(text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
