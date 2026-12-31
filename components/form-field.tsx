"use client";

import { useId } from "react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Props = React.ComponentProps<typeof Input> & {
  label: string;
  name: string;
  errors?: string[];
};

export function FormField({ label, name, errors, ...props }: Props) {
  // Next conserva ocultas las páginas anteriores: un `id` fijo se repetiría.
  const id = useId();
  return (
    <Field data-invalid={errors ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        name={name}
        aria-invalid={errors ? true : undefined}
        aria-describedby={errors ? `${id}-error` : undefined}
        {...props}
      />
      {errors && <FieldError id={`${id}-error`}>{errors[0]}</FieldError>}
    </Field>
  );
}
