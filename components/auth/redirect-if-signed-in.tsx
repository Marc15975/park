import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth/dal";

async function Guard() {
  if (await getCurrentUser()) redirect("/dashboard");
  return null;
}

/** Con sesión abierta no se vuelve a entrar ni a registrarse. Va junto al contenido, para no vaciar la página. */
export function RedirectIfSignedIn() {
  return (
    <Suspense>
      <Guard />
    </Suspense>
  );
}
