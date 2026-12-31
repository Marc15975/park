/** Lee como texto solo los campos pedidos: nunca se pasa el formulario entero. */
export const readForm = <K extends string>(form: FormData, fields: readonly K[]) =>
  Object.fromEntries(fields.map((field) => [field, String(form.get(field) ?? "")])) as Record<K, string>;
