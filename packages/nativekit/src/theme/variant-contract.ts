import type { NativeKitTheme } from "./theme";

export type ComponentSize = "xs" | "sm" | "md" | "lg" | "xl";
export type ComponentDensity = "compact" | "comfortable" | "spacious";
export type ComponentShape = "square" | "rounded" | "pill";
export type ComponentTone = "neutral" | "primary" | "info" | "success" | "warning" | "danger";
export type ComponentVariant = "solid" | "soft" | "outline" | "ghost" | "link";
export type FieldVariant = "outline" | "filled" | "underline" | "ghost";
export type FieldValidationState = "default" | "success" | "warning" | "error";

export interface VariantOptions {
  size?: ComponentSize;
  density?: ComponentDensity;
  shape?: ComponentShape;
  tone?: ComponentTone;
  variant?: ComponentVariant;
}
export interface VariantAppearance {
  minHeight: number; paddingHorizontal: number; paddingVertical: number;
  radius: number; backgroundColor: string; color: string;
  borderColor: string; borderWidth: number;
}
/** Shared defaults. Subcomponent families may constrain unsupported combinations. */
export const componentSizes: Record<ComponentSize, number> = {
  xs: 32, sm: 38, md: 46, lg: 54, xl: 62,
};
export const densityScale: Record<ComponentDensity, number> = {
  compact: 0.8, comfortable: 1, spacious: 1.2,
};
export function resolveVariantAppearance(
  theme: NativeKitTheme,
  {size="md",density="comfortable",shape="rounded",tone="primary",variant="solid"}: VariantOptions = {},
): VariantAppearance {
  const c=theme.colors;
  const active=tone === "neutral" ? c.foreground : c[tone];
  const solidBackground=tone === "neutral" ? c.secondary : active;
  const solidText=tone === "neutral" ? c.onSecondary : c.onPrimary;
  const isSolid=variant === "solid";
  const isSoft=variant === "soft";
  const isOutline=variant === "outline";
  const isLink=variant === "link";
  return {
    minHeight:componentSizes[size],
    paddingHorizontal:Math.round(theme.spacing.md * densityScale[density]),
    paddingVertical:Math.round(theme.spacing.sm * densityScale[density]),
    radius:shape === "square" ? 0 : shape === "pill" ? theme.radius.full : theme.radius.md,
    backgroundColor:isSolid ? solidBackground : isSoft ? c.inset : "transparent",
    color:isSolid ? solidText : active,
    borderColor:isOutline ? (tone === "neutral" ? c.borderStrong : active) : "transparent",
    borderWidth:isOutline ? 1 : 0,
  };
}
export function resolveFieldAppearance(theme:NativeKitTheme,{
  variant="outline",size="md",density="comfortable",shape="rounded",
  state="default",focused=false,disabled=false,
}: {
  variant?:FieldVariant;size?:ComponentSize;density?:ComponentDensity;shape?:ComponentShape;
  state?:FieldValidationState;focused?:boolean;disabled?:boolean;
}) {
  const c=theme.colors;
  const borderColor=state === "error" ? c.danger
    : state === "warning" ? c.warning
    : state === "success" ? c.success
    : focused ? c.focus : c.borderStrong;
  return {
    minHeight: componentSizes[size],
    paddingHorizontal:Math.round(theme.spacing.md*densityScale[density]),
    paddingVertical:Math.round(theme.spacing.xs*densityScale[density]),
    backgroundColor:variant === "filled" ? c.inset : variant === "ghost" ? "transparent" : c.surface,
    borderColor:variant === "ghost" && state === "default" && !focused ? "transparent" : borderColor,
    borderWidth:variant === "ghost" && state === "default" && !focused ? 0 : focused || state !== "default" ? 2 : 1,
    borderBottomWidth:variant === "underline" ? (focused ? 2 : 1) : undefined,
    borderRadius:variant === "underline" ? 0
      : shape === "square" ? 0 : shape === "pill" ? theme.radius.full : theme.radius.md,
    opacity:disabled ? 0.55 : 1,
  };
}
