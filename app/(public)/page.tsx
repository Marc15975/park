import Image from "next/image";
import { ABOUT_IMAGE, HERO_IMAGE } from "@/lib/home-images";

const serif = "font-(family-name:--font-serif-public) font-bold";

export default function Home() {
  return (
    <>
      <section className="relative flex h-svh min-h-[32rem] items-center justify-center overflow-hidden bg-[#232323] px-4 pb-20 text-center text-white">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          unoptimized
          className="scale-105 animate-[hero-drift_10s_infinite] object-cover motion-reduce:animate-none"
        />
        <div className="relative">
          <h1 className={`${serif} text-4xl uppercase [text-shadow:0_4px_12px_rgb(0_0_0/0.3)] sm:text-6xl lg:text-[80px]`}>
            Bienvenido
          </h1>
          <div className="mx-auto mt-7 mb-5 h-[3px] w-[60px] bg-white" />
          <p className="mx-auto max-w-[550px] text-lg">
            Al sistema de venta de entradas para parques de atracción más chévere en Bolivia.
          </p>
        </div>
      </section>

      <div className="relative z-10 mx-auto max-w-6xl -translate-y-1/2 px-4">
        <div className="rounded-[7px] bg-white px-4 py-8 text-center shadow-[0_20px_40px_rgb(0_0_0/0.15)] sm:py-10">
          <h2 className={`${serif} text-4xl uppercase sm:text-6xl lg:text-[80px]`}>Monte mayor</h2>
        </div>
      </div>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-6 pb-24 lg:grid-cols-2">
        <Image
          src={ABOUT_IMAGE}
          alt="Montaña rusa"
          width={483}
          height={327}
          unoptimized
          className="h-auto w-full max-w-[483px] justify-self-center rounded-[7px]"
        />
        <div>
          <h2 className={`${serif} text-3xl sm:text-[45px]`}>Sobre Nosotros</h2>
          <p className="mt-4 leading-7 text-[#555]">
            Somos un grupo de desarrolladores humildes con una gran ambición, dispuestos a mejorar, con la
            intención de innovar en el ámbito tecnológico.
          </p>
        </div>
      </section>
    </>
  );
}
