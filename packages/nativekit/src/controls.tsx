import React from "react";
import {
  ActivityIndicator, Pressable, View,
  type PressableProps, type StyleProp, type ViewStyle,
} from "react-native";
import { useNativeKitTheme } from "./provider";
import { NKText } from "./surface";
import {
  resolveVariantAppearance, type ComponentDensity, type ComponentShape, type ComponentSize,
  type ComponentTone, type ComponentVariant,
} from "./variant-contract";

export type ButtonVariant = ComponentVariant |
  "primary" | "secondary" | "destructive";
export type ButtonSize = ComponentSize;

export interface ButtonProps extends Omit<PressableProps, "children" | "style"> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  tone?: ComponentTone;
  density?: ComponentDensity;
  shape?: ComponentShape;
  loading?: boolean;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
}
export function Button({
  children, variant = "primary", size = "md", tone, shape = "rounded",
  density = "comfortable", loading = false, disabled,
  leading, trailing, fullWidth, style, hitSlop, ...props
}: ButtonProps) {
  const t = useNativeKitTheme();
  const resolvedTone = tone ?? (variant === "destructive" ? "danger"
    : variant === "secondary" ? "neutral" : "primary");
  const resolvedVariant: ComponentVariant = variant === "primary" ||
    variant === "secondary" || variant === "destructive" ? "solid" : variant;
  const v = resolveVariantAppearance(t, {
    size, density, shape, tone: resolvedTone, variant: resolvedVariant,
  });
  const disabledState = !!disabled || loading;
  const foreground = disabledState ? v.color : v.color;
  const isText = typeof children === "string" || typeof children === "number";
  const baseStyle: ViewStyle = {
    minHeight:v.minHeight, paddingHorizontal:v.paddingHorizontal,
    paddingVertical:v.paddingVertical, backgroundColor:v.backgroundColor,
    borderColor:v.borderColor, borderWidth:v.borderWidth, borderRadius:v.radius,
    alignItems:"center",justifyContent:"center",flexDirection:"row",gap:t.spacing.sm,
    opacity:disabledState ? 0.55 : 1, alignSelf:fullWidth ? "stretch" : "flex-start",
  };
  return <Pressable {...props} disabled={disabledState}
    accessibilityRole="button" hitSlop={hitSlop ?? (size==="xs"?6:0)}
    accessibilityState={{ disabled:disabledState, busy:loading }}
    style={({pressed})=>[baseStyle,style,pressed && !disabledState && {opacity:0.86}]}>
    {loading ? <ActivityIndicator size="small" color={foreground} accessibilityLabel="Loading" />
      : leading ? <View>{leading}</View> : null}
    {isText ? <NKText variant="button" style={{
      color:foreground,textAlign:"center",
      textDecorationLine:resolvedVariant==="link"?"underline":"none",
    }}>{children}</NKText> : children}
    {!loading && trailing ? <View>{trailing}</View> : null}
  </Pressable>;
}
export function IconButton({
  accessibilityLabel, icon, variant = "ghost", size = "md", shape = "rounded",
  ...props
}: Omit<ButtonProps,"children" | "leading" | "trailing"> & {
  icon:React.ReactNode; accessibilityLabel:string;
}) {
  return <Button {...props} variant={variant} size={size} shape={shape}
    accessibilityLabel={accessibilityLabel}>{icon}</Button>;
}
