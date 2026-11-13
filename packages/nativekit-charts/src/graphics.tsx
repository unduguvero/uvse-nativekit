
import React, { useId, useState } from "react";
import { ImageBackground, Pressable, View, type ImageSourcePropType, type LayoutChangeEvent, type StyleProp, type ViewStyle } from "react-native";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { NKText, useNativeKitTheme } from "@uvse/nativekit";

export function GradientBackground({ children, colors, angle = "diagonal",
  radius = 18, style }: {
  children: React.ReactNode; colors?: readonly [string, string];
  angle?: "horizontal" | "vertical" | "diagonal"; radius?: number; style?: StyleProp<ViewStyle>;
}) {
  const t = useNativeKitTheme();
  const start = colors?.[0] ?? t.colors.primary;
  const end = colors?.[1] ?? t.colors.focus;
  // An independent SVG id prevents gradients in adjacent cards from colliding.
  const id = "nk-gradient-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [size, setSize] = useState({ width: 0, height: 0 });
  const onLayout = ({ nativeEvent: { layout } }: LayoutChangeEvent) => {
    const width = Math.max(0, layout.width);
    const height = Math.max(0, layout.height);
    setSize(previous => previous.width === width && previous.height === height
      ? previous : { width, height });
  };
  const endPoint = angle === "horizontal" ? { x2: "100%", y2: "0%" } :
    angle === "vertical" ? { x2: "0%", y2: "100%" } :
      { x2: "100%", y2: "100%" };
  // Let the native View grow with its children. The SVG then measures that
  // actual height; percentage-height SVGs previously clipped large-font text.
  return <View onLayout={onLayout} style={[{
    position: "relative", borderRadius: radius, overflow: "hidden",
    backgroundColor: start,
  }, style]}>
    {size.width > 0 && size.height > 0 ?
      <Svg pointerEvents="none" width={size.width} height={size.height}
        style={{ position: "absolute", top: 0, left: 0 }}>
        <Defs><LinearGradient id={id} x1="0%" y1="0%"
          x2={endPoint.x2} y2={endPoint.y2}>
          <Stop offset="0%" stopColor={start} />
          <Stop offset="100%" stopColor={end} />
        </LinearGradient></Defs>
        <Rect width={size.width} height={size.height} fill={"url(#" + id + ")"} />
      </Svg> : null}
    {children}
  </View>;
}
export function GradientButton({ title, onPress, disabled, busy = false,
  colors, radius = 12 }: {
  title: string; onPress: () => void; disabled?: boolean; busy?: boolean;
  colors?: readonly [string, string]; radius?: number;
}) {
  const t = useNativeKitTheme();
  return <Pressable accessibilityRole="button" accessibilityLabel={title}
    accessibilityState={{ disabled: !!disabled || busy, busy }}
    disabled={disabled || busy} onPress={onPress}
    style={({ pressed }) => ({ opacity: disabled || busy ? 0.5 : pressed ? 0.87 : 1 })}>
    <GradientBackground colors={colors} radius={radius} style={{ minHeight: 48,
      paddingVertical: t.spacing.md, paddingHorizontal: t.spacing.lg,
      justifyContent: "center", alignItems: "center" }}>
      <NKText variant="label" style={{ color: t.colors.onPrimary }}>{busy ? "Working…" : title}</NKText>
    </GradientBackground>
  </Pressable>;
}
/** Photograph/background component; pass a scrim strong enough for actual image contrast. */
export function ImageOverlayCard({ source, accessibilityLabel, children, height = 220,
  overlayOpacity = 0.55 }: {
  source: ImageSourcePropType; accessibilityLabel: string;
  children: React.ReactNode; height?: number; overlayOpacity?: number;
}) {
  const t = useNativeKitTheme();
  return <ImageBackground source={source} resizeMode="cover"
    accessibilityLabel={accessibilityLabel} imageStyle={{ borderRadius: t.radius.lg }}
    style={{ height, borderRadius: t.radius.lg, overflow: "hidden", justifyContent: "flex-end" }}>
    <View style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: "#061426",
      opacity: Math.max(0, Math.min(1, overlayOpacity)) }} />
    <View style={{ padding: t.spacing.lg }}>{children}</View>
  </ImageBackground>;
}
export function IllustrationFrame({ children, description, size = 120 }: {
  children: React.ReactNode; description: string; size?: number;
}) {
  const t = useNativeKitTheme();
  return <View accessible accessibilityLabel={description} accessibilityRole="image"
    style={{ width: size, height: size, borderRadius: t.radius.xl,
      alignItems: "center", justifyContent: "center", backgroundColor: t.colors.inset }}>
    {children}
  </View>;
}
