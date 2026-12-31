import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ReceiptText, Ticket, UserPlus } from "lucide-react";
import { Attractions, ParkFigures } from "@/components/public/park-sections";
import { ABOUT_IMAGE, HERO_IMAGE } from "@/lib/home-images";

const serif = "font-(family-name:--font-serif-public) font-bold";
const button = "rounded-[5px] px-7 py-3.5 text-sm font-medium tracking-wide uppercase transition-colors";

const STEPS = [
  { icon: UserPlus, title: "Crea tu cuenta", text: "Regístrate gratis con tu correo." },
  { icon: Ticket, title: "Compra en caja", text: "Da tu nombre o carnet y elige tus atracciones." },
  { icon: ReceiptText, title: "Guarda tu comprobante", text: "Revísalo y descárgalo en PDF desde «Mis compras»." },
];

export default function Home() {
  return (
    <>
      <section className="relative flex h-svh min-h-[38rem] items-center justify-center overflow-hidden bg-[#232323] px-4 pt-20 pb-24 text-center text-white">
        <Image src={HERO_IMAGE} alt="" fill loading="eager" fetchPriority="high" unoptimized className="object-cover" />
        <div className="relative">
          <h1 className={`${serif} text-4xl uppercase [text-shadow:0_4px_12px_rgb(0_0_0/0.3)] sm:text-6xl lg:text-[80px]`}>
            Bienvenido
          </h1>
          <div className="mx-auto mt-7 mb-5 h-[3px] w-[60px] bg-[#41a451]" />
          <p className="mx-auto max-w-[550px] text-lg leading-[30px] font-light">
            Al sistema de venta de entradas para parques de atracción más chévere en Bolivia.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a href="#visit" className={`${button} bg-[#2f7d3b] hover:bg-[#41a451]`}>
              Arma tu visita
            </a>
            <Link href="/catalog" className={`${button} border border-white/70 hover:bg-white hover:text-[#151515]`}>
              Ver catálogo
            </Link>
          </div>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-24 max-w-[1200px] px-4">
        <div className="rounded-[7px] bg-white px-4 py-10 text-center shadow-[0_20px_40px_rgb(0_0_0/0.15)]">
          <h2 className={`${serif} text-4xl uppercase sm:text-6xl`}>Monte mayor</h2>
          <Suspense>
            <ParkFigures />
          </Suspense>
        </div>
      </div>

      <section id="visit" className="mx-auto max-w-[1200px] scroll-mt-20 px-4 pt-24">
        <h2 className={`${serif} text-center text-3xl sm:text-[45px]`}>Arma tu visita</h2>
        <p className="mt-3 text-center font-light text-[#444]">
          Elige lo que quieres disfrutar y mira cuánto te costará.
        </p>
        <Suspense fallback={<p className="mt-8 text-center">Cargando…</p>}>
          <Attractions />
        </Suspense>
      </section>

      <section className="mt-24 bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4">
          <h2 className={`${serif} text-center text-3xl sm:text-[45px]`}>Cómo funciona</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="reveal text-center">
                <span className="relative mx-auto flex size-20 items-center justify-center rounded-full bg-[#f5f5f5] text-[#2f7d3b]">
                  <Icon className="size-9" />
                  <span className="absolute -top-1 -right-1 flex size-7 items-center justify-center rounded-full bg-[#323232] text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                </span>
                <h3 className={`${serif} mt-5 text-xl`}>{title}</h3>
                <p className="mx-auto mt-2 max-w-64 text-sm font-light text-[#444]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="reveal mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-10 px-4 py-24 lg:flex-row">
        <Image
          src={ABOUT_IMAGE}
          alt="Montaña rusa"
          width={483}
          height={327}
          unoptimized
          className="h-auto w-full max-w-[483px] rounded-[7px] shadow-xl"
        />
        <div className="lg:max-w-[470px]">
          <h2 className={`${serif} text-3xl sm:text-[45px]`}>Sobre Nosotros</h2>
          <p className="mt-6 text-[15px] leading-[25px] font-light text-[#333]">
            Somos un grupo de desarrolladores humildes con una gran ambición, dispuestos a mejorar, con la
            intención de innovar en el ámbito tecnológico.
          </p>
        </div>
      </section>
    </>
  );
}
