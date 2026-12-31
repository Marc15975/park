import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-4xl font-semibold">Monte Mayor</h1>
      <p>Entradas y servicios del parque de atracciones.</p>
      <div className="flex gap-3">
        <Link href="/login" className="rounded-md bg-foreground px-4 py-2 text-background">
          Iniciar sesión
        </Link>
        <Link href="/register" className="rounded-md border border-foreground/25 px-4 py-2">
          Crear cuenta
        </Link>
      </div>
    </main>
  );
}
