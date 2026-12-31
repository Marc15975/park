import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RegisterForm } from "./form";

export const metadata: Metadata = { title: "Crear cuenta · Monte Mayor" };

export default function RegisterPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1 className="text-xl">Crear cuenta</h1>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <RegisterForm />
      </CardContent>
      <CardFooter className="gap-1 text-sm">
        ¿Ya tienes cuenta?
        <Link href="/login" className="underline underline-offset-4">
          Inicia sesión
        </Link>
      </CardFooter>
    </Card>
  );
}
