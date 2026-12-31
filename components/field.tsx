type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  etiqueta: string;
  name: string;
  errores?: string[];
};

export function Campo({ etiqueta, name, errores, ...props }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium">
        {etiqueta}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={errores ? true : undefined}
        aria-describedby={errores ? `${name}-error` : undefined}
        className="rounded-md border border-foreground/25 bg-background px-3 py-2"
        {...props}
      />
      {errores && (
        <p id={`${name}-error`} className="text-sm text-red-600">
          {errores[0]}
        </p>
      )}
    </div>
  );
}
