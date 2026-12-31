"use client";

import { useActionState } from "react";
import { Campo } from "@/components/campo";
import { registrar, type Estado } from "../actions";

export function FormularioRegistro() {
  const [estado, accion, enviando] = useActionState(registrar, {} as Estado);
  const { errores, valores } = estado;
  return (
    <form action={accion} className="flex flex-col gap-4">
      <Campo etiqueta="Nombre" name="nombre" autoComplete="given-name" required maxLength={30} defaultValue={valores?.nombre} errores={errores?.nombre} />
      <Campo etiqueta="Apellido" name="apellido" autoComplete="family-name" required maxLength={30} defaultValue={valores?.apellido} errores={errores?.apellido} />
      <Campo etiqueta="Correo" name="email" type="email" autoComplete="email" required defaultValue={valores?.email} errores={errores?.email} />
      <Campo etiqueta="Contraseña" name="password" type="password" autoComplete="new-password" required minLength={8} errores={errores?.password} />
      <Campo etiqueta="Repite la contraseña" name="confirmacion" type="password" autoComplete="new-password" required errores={errores?.confirmacion} />
      <button
        disabled={enviando}
        className="rounded-md bg-foreground px-4 py-2 text-background disabled:opacity-50"
      >
        {enviando ? "Creando cuenta…" : "Crear cuenta"}
      </button>
    </form>
  );
}
