import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { LoginForm } from "./form";

export const metadata: Metadata = { title: "Iniciar sesión · Monte Mayor" };

export default function LoginPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1 className="text-xl">Iniciar sesión</h1>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <LoginForm />
      </CardContent>
      <CardFooter className="gap-1 text-sm">
        ¿No tienes cuenta?
        <Link href="/register" className="underline underline-offset-4">
          Regístrate
        </Link>
      </CardFooter>
    </Card>
  );
}
