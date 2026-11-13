import { Box as View } from "@uvse/nativekit/ui/box";
/** Original, token-driven UVSE community mark; no business permissions or API dependencies. */
import React from "react";
import { type StyleProp, type ViewStyle } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { NKText, readableTextColor, useNativeKitTheme, type BrandIdentity } from "@uvse/nativekit";

export const ORIGINAL_UVSE_BLUE = "#24649A";
export type UVSELogoTone = "primary" | "foreground" | "original" | "white" | "black";
export function UVSESymbol({ size = 64, tone = "primary", color, style, accessibleLabel = "Undugu Vero logo" }: {
  size?: number; tone?: UVSELogoTone; color?: string;
  style?: StyleProp<ViewStyle>; accessibleLabel?: string;
}) {
  const t = useNativeKitTheme();
  const fill = color ?? (tone === "foreground" ? t.colors.foreground
    : tone === "original" ? ORIGINAL_UVSE_BLUE
    : tone === "white" ? "#FFFFFF" : tone === "black" ? "#000000" : t.colors.primary);
  // The dark-mode action green is light enough to need dark mark strokes.
  const stroke = /^#[0-9a-f]{6}$/i.test(fill) ? readableTextColor(fill) : "#FFFFFF";
  return <View className="items-center justify-center" accessible accessibilityRole="image" accessibilityLabel={accessibleLabel}
    style={[{ width: size, height: size, justifyContent: "center", alignItems: "center" }, style]}>
    <Svg width={size} height={size} viewBox="0 0 64 64" pointerEvents="none">
      <Rect x="1" y="1" width="62" height="62" rx="20" fill={fill} />
      <Circle cx="24" cy="27" r="12" stroke={stroke} strokeWidth="5" fill="none" />
      <Circle cx="40" cy="27" r="12" stroke={stroke} strokeWidth="5" fill="none" opacity={0.9} />
      <Path d="M15 43L24 52L32 43L40 52L49 43" stroke={stroke}
        strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  </View>;
}
export function UVSELogoLockup({ name = "UNDUGU VERO", tagline, size = 58, color,
  layout = "horizontal" }: { name?: string; tagline?: string; size?: number;
  color?: string; layout?: "horizontal" | "vertical" }) {
  const t = useNativeKitTheme();
  return <View className="items-center gap-2" style={{ flexDirection: layout === "horizontal" ? "row" : "column",
    alignItems: "center", gap: t.spacing.sm }}>
    <UVSESymbol size={size} color={color} />
    <View className="gap-1" style={{ alignItems: layout === "vertical" ? "center" : "flex-start", gap: 3 }}>
      <NKText variant="heading" style={{ fontSize: Math.max(16, size * .36),
        color: color ?? t.colors.foreground }}>{name}</NKText>
      {tagline ? <NKText variant="caption" tone="muted">{tagline}</NKText> : null}
    </View>
  </View>;
}
/** The host application owns tenant names, roles and authorization. */
export function makeUVSEIdentity({ name = "Undugu Vero", tagline }: {
  name?: string; tagline?: string;
} = {}): BrandIdentity {
  return { name, tagline, shortName: "UV",
    logoRenderer: ({ size, color }) => <UVSESymbol size={size} color={color} /> };
}
