"use client";

import { useEffect, useLayoutEffect } from "react";
import { applyTheme, subscribeTheme, THEME_SCRIPT } from "@/lib/theme";

/** Pone el tema en `<html>` y lo mantiene. */
export function ThemeSync() {
  // Al cambiar de idioma React vuelve a crear `<html>` y se perdería el atributo.
  useLayoutEffect(applyTheme, []);
  useEffect(() => subscribeTheme(() => {}), []);
  return null;
}

// Como recomienda la guía de Next: en el cliente va como texto, para que React no avise.
export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }}
    />
  );
}
