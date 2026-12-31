"use client";

import { useT } from "@/lib/i18n/client";

export function LoadingText({ className }: { className?: string }) {
  const t = useT();
  return <p className={className}>{t("Cargando…")}</p>;
}
