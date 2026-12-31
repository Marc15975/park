"use client";

import { useT } from "@/lib/i18n/client";
import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Props = React.ComponentProps<typeof Input> & {
  label: string;
  name: string;
  errors?: string[];
  icon?: React.ReactNode;
};

export function FormField({ label, name, errors, icon, type, className, ...props }: Props) {
  const t = useT();
  // Next conserva ocultas las páginas anteriores: un `id` fijo se repetiría.
  const id = useId();
  const [visible, setVisible] = useState(false);
  const password = type === "password";

  return (
    <Field data-invalid={errors ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground [&_svg]:size-4">
            {icon}
          </span>
        )}
        <Input
          id={id}
          name={name}
          type={password && visible ? "text" : type}
          aria-invalid={errors ? true : undefined}
          aria-describedby={errors ? `${id}-error` : undefined}
          className={cn(icon && "pl-9", password && "pr-10", className)}
          {...props}
        />
        {password && (
          <button
            type="button"
            aria-label={visible ? t("Ocultar contraseña") : t("Mostrar contraseña")}
            aria-pressed={visible}
            onClick={() => setVisible((value) => !value)}
            className="absolute top-1/2 right-1 flex size-7 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        )}
      </div>
      {errors && <FieldError id={`${id}-error`}>{errors[0]}</FieldError>}
    </Field>
  );
}
