import React from "react";
import { View, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import { Button as GButton, ButtonText, ButtonSpinner } from "../../ui/button";
import { useNativeKitTheme } from "../../providers/provider";
import { resolveVariantAppearance, type ComponentDensity, type ComponentShape,
  type ComponentSize, type ComponentTone, type ComponentVariant } from "../../theme/variant-contract";

export type ButtonVariant = ComponentVariant | "primary" | "secondary" | "destructive";
export type ButtonSize = ComponentSize;
export interface ButtonProps extends Omit<PressableProps, "children" | "style"> {
  children: React.ReactNode; variant?: ButtonVariant; size?: ButtonSize;
  tone?: ComponentTone; density?: ComponentDensity; shape?: ComponentShape;
  loading?: boolean; leading?: React.ReactNode; trailing?: React.ReactNode;
  fullWidth?: boolean; style?: StyleProp<ViewStyle>;
}
const gsVariant = (v: ButtonVariant) =>
  v === "secondary" || v === "soft" ? "secondary" as const :
  v === "destructive" ? "destructive" as const :
  v === "outline" || v === "ghost" || v === "link" ? v : "default" as const;

export function Button({ children, variant = "primary", size = "md", tone,
  density = "comfortable", shape = "rounded", loading = false, disabled,
  leading, trailing, fullWidth, style, hitSlop, accessibilityState, ...props }: ButtonProps) {
  const t = useNativeKitTheme();
  const intent = tone ?? (variant === "destructive" ? "danger" :
    variant === "secondary" ? "neutral" : "primary");
  const appearance = resolveVariantAppearance(t, { size, density, shape, tone: intent,
    variant: variant === "primary" || variant === "secondary" ||
      variant === "destructive" ? "solid" : variant });
  const busy = !!disabled || loading;
  const base: ViewStyle = {
    minHeight: Math.max(44, appearance.minHeight),
    paddingHorizontal: appearance.paddingHorizontal, paddingVertical: appearance.paddingVertical,
    backgroundColor: appearance.backgroundColor, borderColor: appearance.borderColor,
    borderWidth: appearance.borderWidth, borderRadius: appearance.radius,
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: t.spacing.sm, opacity: busy ? .55 : 1,
    alignSelf: fullWidth ? "stretch" : "flex-start",
  };
  const isText = typeof children === "string" || typeof children === "number";
  return <GButton {...props} variant={gsVariant(variant)}
    size={size === "xs" ? "sm" : size === "xl" ? "lg" :
      size === "md" ? "default" : size}
    isDisabled={busy} hitSlop={hitSlop ?? (size === "xs" ? 8 : 0)}
    accessibilityRole="button"
    accessibilityState={{ ...accessibilityState, disabled: busy, busy: loading }}
    style={[base, style]}>
    {loading ? <ButtonSpinner color={appearance.color} /> :
      leading ? <View>{leading}</View> : null}
    {isText ? <ButtonText style={{ color: appearance.color,
      fontFamily: t.typography.body }}>{children}</ButtonText> : children}
    {!loading && trailing ? <View>{trailing}</View> : null}
  </GButton>;
}
export function IconButton({ accessibilityLabel, icon, variant = "ghost",
  size = "md", shape = "rounded", ...props }:
  Omit<ButtonProps, "children" | "leading" | "trailing"> &
  { icon: React.ReactNode; accessibilityLabel: string }) {
  return <Button {...props} accessibilityLabel={accessibilityLabel}
    variant={variant} size={size} shape={shape}>{icon}</Button>;
}
