import type { Metadata } from "next";
import Link from "next/link";
import { FormularioRegistro } from "./formulario";

export const metadata: Metadata = { title: "Crear cuenta · Monte Mayor" };

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Crear cuenta</h1>
      <FormularioRegistro />
      <p className="text-sm">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="underline">
          Inicia sesión
        </Link>
      </p>
    </>
  );
}
