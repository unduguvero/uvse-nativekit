export type AdaptiveSize = "compact" | "medium" | "expanded";
export function sizeFromWidth(width: number): AdaptiveSize {
  if (width < 600) return "compact";
  if (width < 840) return "medium";
  return "expanded";
}
