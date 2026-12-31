import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-4xl font-semibold">Monte Mayor</h1>
      <p className="text-muted-foreground">Entradas y servicios del parque de atracciones.</p>
      <div className="flex gap-3">
        <Link href="/login" className={buttonVariants({ size: "lg" })}>
          Iniciar sesión
        </Link>
        <Link href="/register" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Crear cuenta
        </Link>
      </div>
    </main>
  );
}
