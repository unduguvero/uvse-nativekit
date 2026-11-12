import React from "react";
import {
  Pressable, View,
  type PressableProps, type StyleProp, type TextProps, type TextStyle, type ViewProps, type ViewStyle,
} from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { Box as GBox } from "../../ui/box";
import { Card as GCard } from "../../ui/card";
import { Text as GText } from "../../ui/text";
import { Divider as GDivider } from "../../ui/divider";
import type { SpaceKey, SurfaceLevel } from "../../theme/theme";
import type { ComponentDensity, ComponentShape, ComponentTone } from "../../theme/variant-contract";
import { densityScale } from "../../theme/variant-contract";

export type TextTone = "default" | "muted" | "success" | "warning" | "danger" | "info";
export type TextVariant = "body" | "label" | "caption" | "heading" | "title" | "mono" | "display" | "subtitle" | "button" | "numeric";

export function NKText({
  variant = "body", tone = "default", style, children, ...props
}: TextProps & { variant?: TextVariant; tone?: TextTone }) {
  const t = useNativeKitTheme();
  const size: Record<TextVariant, number> = { body: 15, label: 14, caption: 12, heading: 20, title: 28, mono: 14, display: 34, subtitle: 17, button: 14, numeric: 18 };
  const color = tone === "default" ? t.colors.foreground
    : tone === "muted" ? t.colors.muted : t.colors[tone];
  const typography: TextStyle = {
    color, fontSize: size[variant], lineHeight: Math.round(size[variant] * 1.42),
    fontFamily: variant === "mono" ? t.typography.mono :
      variant === "numeric" ? (t.typography.numeric ?? t.typography.mono) :
      variant === "display" ? (t.typography.display ?? t.typography.heading) :
      variant === "heading" || variant === "title" ? t.typography.heading :
      variant === "label" || variant === "button" || variant === "subtitle"
        ? (t.typography.label ?? t.typography.body) : t.typography.body,
    // Explicitly loaded font files should not request a different synthetic
    // fontWeight: Android can fall back to the device's customized system font.
    fontWeight: variant === "heading" || variant === "title" || variant === "display"
      ? (t.typography.heading ? undefined : "700") :
      variant === "label" || variant === "button" || variant === "subtitle"
        ? (t.typography.label ? undefined : "600") : (t.typography.body ? undefined : "400"),
  };
  return <GText {...props} style={[typography, style]}>{children}</GText>;
}

export function elevation(level: SurfaceLevel, shadowColor = "#000000"): ViewStyle {
  if (level === "canvas" || level === "inset" || level === "surface") return {};
  const floating = level === "floating";
  return {
    elevation: floating ? 9 : 3,
    shadowColor, shadowOpacity: floating ? 0.17 : 0.08,
    shadowRadius: floating ? 16 : 8, shadowOffset: { width: 0, height: floating ? 7 : 3 },
  };
}

export function Surface({
  level = "surface", padding = "md", radius = "lg", style, children, ...props
}: ViewProps & { level?: SurfaceLevel; padding?: SpaceKey | 0; radius?: "sm" | "md" | "lg" | "xl" }) {
  const t = useNativeKitTheme();
  const color = level === "canvas" ? t.colors.canvas : level === "raised" || level === "floating" ? t.colors.raised
    : level === "inset" ? t.colors.inset : t.colors.surface;
  return (
    <GBox {...props} className="rounded-2xl border-border" style={[{
      backgroundColor: color, padding: padding === 0 ? 0 : t.spacing[padding],
      borderRadius: t.radius[radius], borderWidth: level === "canvas" ? 0 : 1,
      borderColor: t.colors.border,
    }, elevation(level), style]}>{children}</GBox>
  );
}

export type CardVariant = "flat" | "outlined" | "raised" | "interactive" | "selectable";
export interface CardProps extends Omit<PressableProps, "style" | "children"> {
  /** Cards render element content, not the Pressable render-prop callback form. */
  children?: React.ReactNode;
  level?: Exclude<SurfaceLevel, "canvas">;
  variant?: CardVariant;
  selected?: boolean;
  tone?: ComponentTone;
  shape?: ComponentShape;
  density?: ComponentDensity;
  padding?: SpaceKey | 0;
  style?: StyleProp<ViewStyle>;
}
export function Card({
  level, variant = "raised", selected = false,
  tone = "neutral", shape = "rounded", density = "comfortable",
  padding = "md", style, children, onPress, disabled, ...props
}: CardProps) {
  const t=useNativeKitTheme();
  const actualLevel = level ?? (variant === "flat" || variant === "outlined" ?
    "surface" : "raised");
  const color = actualLevel === "inset" ? t.colors.inset
    : actualLevel === "surface" ? t.colors.surface : t.colors.raised;
  const toneColor = tone === "neutral" ? t.colors.primary : t.colors[tone];
  const base:ViewStyle = {
    backgroundColor:color,
    padding:padding === 0 ? 0 : Math.round(t.spacing[padding] * densityScale[density]),
    borderRadius:shape === "square" ? 0 : shape === "pill" ? t.radius.full : t.radius.lg,
    borderWidth: selected ? 2 : variant === "flat" ? 0 : 1,
    borderColor:selected ? toneColor : t.colors.border,
    ...(variant === "flat" || variant === "outlined" ? {} : elevation(actualLevel)),
    opacity:disabled ? 0.55 : 1,
  };
  const content = <GCard className="bg-card border-border rounded-2xl"
    style={[base, style]}>{children}</GCard>;
  if (!onPress) return content;
  return <Pressable {...props} onPress={onPress} disabled={disabled}
    accessibilityRole="button" accessibilityState={{
      disabled: !!disabled, selected: variant === "selectable" ? selected : undefined,
    }}
    style={({pressed})=>[pressed && {opacity:0.9,transform:[{scale:0.995}]}]}>
    {content}
  </Pressable>;
}

export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  const t = useNativeKitTheme();
  return <GDivider style={[{backgroundColor: t.colors.border}, style]} />;
}
