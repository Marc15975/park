"use server";

import { redirect } from "next/navigation";
import { cerrarSesionActual } from "@/lib/auth/session";

export async function cerrarSesion() {
  await cerrarSesionActual();
  redirect("/login");
}
