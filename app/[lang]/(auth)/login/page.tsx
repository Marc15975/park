import { getT } from "@/lib/i18n/server";
import { RedirectIfSignedIn } from "@/components/auth/redirect-if-signed-in";
import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: `${t("Iniciar sesión")} · Monte Mayor` };
}

export default async function LoginPage() {
  const t = await getT();
  return (
    <>
      <RedirectIfSignedIn />
      <h1 className="text-3xl font-bold tracking-tight">{t("Iniciar sesión")}</h1>
      <p className="mt-2 mb-8 text-muted-foreground">{t("Entra para ver tus compras y comprobantes.")}</p>
      <LoginForm />
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t("¿No tienes cuenta?")}{" "}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          {t("Regístrate")}
        </Link>
      </p>
    </>
  );
}
