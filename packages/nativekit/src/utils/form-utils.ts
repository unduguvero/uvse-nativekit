/** Pure input helpers; values remain strings to avoid floating point precision loss. */
export function normalizeDecimalInput(input: string, precision = 2, allowNegative = false): string {
  const safePrecision = Math.max(0, Math.min(8, Math.floor(precision)));
  const negative = allowNegative && input.trim().startsWith("-");
  const cleaned = input.replace(/[^\d.]/g, "");
  const [whole = "", ...rest] = cleaned.split(".");
  const fraction = rest.join("").slice(0, safePrecision);
  const decimal = cleaned.includes(".") && safePrecision > 0 ? "." + fraction : "";
  return (negative ? "-" : "") + whole + decimal;
}
export function normalizeDateInput(input: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input)) return null;
  const [y, m, d] = input.split("-").map(Number);
  if (y === undefined || m === undefined || d === undefined) return null;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d
    ? input : null;
}
export function normalizeTimeInput(input: string): string | null {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(input) ? input : null;
}
export function filterChoices<T extends { label: string }>(choices: readonly T[], query: string): T[] {
  const term = query.trim().toLocaleLowerCase();
  return term ? choices.filter((c) => c.label.toLocaleLowerCase().includes(term)) : [...choices];
}
export type FieldErrors<T extends string> = Partial<Record<T, string>>;
export type FormValidators<T extends string> = Partial<Record<T, (value: string) => string | null>>;
export function validateForm<T extends string>(
  values: Record<T, string>, validators: FormValidators<T>,
): FieldErrors<T> {
  const errors: FieldErrors<T> = {};
  for (const key of Object.keys(validators) as T[]) {
    const reason = validators[key]?.(values[key]);
    if (reason) errors[key] = reason;
  }
  return errors;
}
