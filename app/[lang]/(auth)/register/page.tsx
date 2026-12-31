import { getT } from "@/lib/i18n/server";
import { RedirectIfSignedIn } from "@/components/auth/redirect-if-signed-in";
import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "./form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: `${t("Crear cuenta")} · Monte Mayor` };
}

export default async function RegisterPage() {
  const t = await getT();
  return (
    <>
      <RedirectIfSignedIn />
      <h1 className="text-3xl font-bold tracking-tight">{t("Crear cuenta")}</h1>
      <p className="mt-2 mb-8 text-muted-foreground">{t("Es gratis y toma un minuto.")}</p>
      <RegisterForm />
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t("¿Ya tienes cuenta?")}{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          {t("Inicia sesión")}
        </Link>
      </p>
    </>
  );
}
