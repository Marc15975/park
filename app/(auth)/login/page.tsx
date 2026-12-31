import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./form";

export const metadata: Metadata = { title: "Iniciar sesión · Monte Mayor" };

export default function LoginPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Iniciar sesión</h1>
      <LoginForm />
      <p className="text-sm">
        ¿No tienes cuenta?{" "}
        <Link href="/register" className="underline">
          Regístrate
        </Link>
      </p>
    </>
  );
}
