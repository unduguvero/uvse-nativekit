/** Pure helpers. Never announce secrets, OTPs or recovery codes. */
export function describeStep(current: number, total: number, label: string): string {
  const totalSafe = Math.max(1, Math.floor(total));
  const currentSafe = Math.max(1, Math.min(totalSafe, Math.floor(current)));
  return "Step " + currentSafe + " of " + totalSafe + ": " + label;
}
export function describeProgress(value: number, max = 100, label = "Progress"): string {
  const percentage = max > 0 && Number.isFinite(value)
    ? Math.round(Math.max(0, Math.min(1, value / max)) * 100) : 0;
  return label + ": " + percentage + " percent";
}
