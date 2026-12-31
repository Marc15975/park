import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./form";

export const metadata: Metadata = { title: "Iniciar sesión · Monte Mayor" };

export default function LoginPage() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Iniciar sesión</h1>
      <p className="mt-2 mb-8 text-muted-foreground">Entra para ver tus compras y comprobantes.</p>
      <LoginForm />
      <p className="mt-6 text-center text-sm text-muted-foreground">
        ¿No tienes cuenta?{" "}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          Regístrate
        </Link>
      </p>
    </>
  );
}
