export type SemanticTextVariant =
  | "body"
  | "label"
  | "caption"
  | "heading"
  | "title"
  | "mono"
  | "display"
  | "subtitle"
  | "button"
  | "numeric";

export type BundledFontWeight = "400" | "500" | "600" | "700";

export function fontWeightForVariant(
  variant: SemanticTextVariant,
): BundledFontWeight {
  if (variant === "heading" || variant === "title" || variant === "display")
    return "700";
  if (variant === "label" || variant === "button" || variant === "subtitle")
    return "600";
  if (variant === "numeric") return "500";
  return "400";
}
