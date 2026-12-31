import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "./form";

export const metadata: Metadata = { title: "Crear cuenta · Monte Mayor" };

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Crear cuenta</h1>
      <RegisterForm />
      <p className="text-sm">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="underline">
          Inicia sesión
        </Link>
      </p>
    </>
  );
}
