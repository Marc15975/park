"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useT } from "@/lib/i18n/client";
import { readTheme, saveTheme, subscribeTheme, THEMES, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const NAMES = { light: "Claro", dark: "Oscuro", system: "Sistema" } as const;

/** Las tres opciones, para usarlas dentro de un desplegable. */
export function ThemeOptions() {
  const t = useT();
  const theme = useSyncExternalStore(subscribeTheme, readTheme, (): Theme => "system");
  return (
    <DropdownMenuGroup>
      <DropdownMenuLabel>{t("Tema")}</DropdownMenuLabel>
      <DropdownMenuRadioGroup value={theme} onValueChange={(value) => saveTheme(value as Theme)}>
        {THEMES.map((option) => (
          <DropdownMenuRadioItem key={option} value={option} closeOnClick className="py-2">
            {t(NAMES[option])}
          </DropdownMenuRadioItem>
        ))}
      </DropdownMenuRadioGroup>
    </DropdownMenuGroup>
  );
}

export function ThemeSwitcher({ className }: { className?: string }) {
  const t = useT();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t("Cambiar tema")}
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-sm opacity-70 hover:bg-current/10 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring aria-expanded:bg-current/10",
          className,
        )}
      >
        <Sun className="size-4 dark:hidden" />
        <Moon className="hidden size-4 dark:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <ThemeOptions />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
