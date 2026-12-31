"use server";

import { revalidatePath } from "next/cache";
import { destroyCurrentSession } from "@/lib/auth/session";

/** Cierra la sesión sin salir de la página pública en la que se está. */
export async function logoutHere() {
  await destroyCurrentSession();
  revalidatePath("/", "layout");
}
