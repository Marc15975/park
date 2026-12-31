type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  errors?: string[];
};

export function Field({ label, name, errors, ...props }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={errors ? true : undefined}
        aria-describedby={errors ? `${name}-error` : undefined}
        className="rounded-md border border-foreground/25 bg-background px-3 py-2"
        {...props}
      />
      {errors && (
        <p id={`${name}-error`} className="text-sm text-red-600">
          {errors[0]}
        </p>
      )}
    </div>
  );
}
