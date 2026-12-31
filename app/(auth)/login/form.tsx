"use client";

import { useActionState } from "react";
import { Campo } from "@/components/field";
import { iniciarSesion, type Estado } from "../actions";

export function FormularioLogin() {
  const [estado, accion, enviando] = useActionState(iniciarSesion, {} as Estado);
  return (
    <form action={accion} className="flex flex-col gap-4">
      {estado.mensaje && (
        <p role="alert" className="text-sm text-red-600">
          {estado.mensaje}
        </p>
      )}
      <Campo
        etiqueta="Correo"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={estado.valores?.email}
        errores={estado.errores?.email}
      />
      <Campo
        etiqueta="Contraseña"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        errores={estado.errores?.password}
      />
      <button
        disabled={enviando}
        className="rounded-md bg-foreground px-4 py-2 text-background disabled:opacity-50"
      >
        {enviando ? "Ingresando…" : "Ingresar"}
      </button>
    </form>
  );
}
