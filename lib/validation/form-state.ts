export type FormState = {
  message?: string;
  errors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
};
