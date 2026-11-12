import { Box as View } from "@uvse/nativekit/ui/box";
import React, { createContext, useContext, useId, useMemo } from "react";
import { StyleSheet, useColorScheme, type StyleProp, type ViewStyle } from "react-native";
import Svg, { Defs, LinearGradient, Rect, Stop, SvgXml } from "react-native-svg";
import {
  NKText, Surface, createTheme, useNativeKitMode, useNativeKitTheme,
  type NativeKitTheme, type ThemeMode, type SurfaceLevel, type SpaceKey,
} from "@uvse/nativekit";
import type { PatternFit, PatternName, PatternPlacement } from "./catalog";
import {
  makePatternSvg, patternOpacity, resolveGradientColors, resolvePatternColors,
  type PatternIntensity, type PatternPalette, type PatternTone,
} from "./palette";

export type PatternMode = "inherit" | "system" | "light" | "dark";
export type PatternGradient = "none" | "soft" | "brand" | "ocean" | "sunset" | "forest";
export type PatternGradientDirection = "horizontal" | "vertical" | "diagonal";
export interface PatternAppearance {
  pattern?: PatternName;
  palette?: PatternPalette;
  tone?: PatternTone;
  intensity?: PatternIntensity;
  /** Overrides the preset opacity, from 0 to 1. */
  opacity?: number;
  /** An optional per-slot override; colors must be hex strings. */
  colors?: readonly string[];
  mode?: PatternMode;
  fit?: PatternFit;
  scale?: number;
  rotation?: number;
  /** Gradient is a background underneath the transparent pattern. */
  gradient?: PatternGradient;
  gradientColors?: readonly [string,string];
  gradientDirection?: PatternGradientDirection;
}
const PatternDefaults = createContext<PatternAppearance>({
  pattern: "topographic", palette: "auto", tone: "neutral",
  intensity: "ambient", mode: "inherit", fit: "cover", scale: 1, gradient: "none",
});
export function PatternProvider({ defaults, children }: {
  defaults: PatternAppearance; children: React.ReactNode;
}) {
  const parent = useContext(PatternDefaults);
  const next = useMemo(() => ({ ...parent, ...defaults }), [parent, defaults]);
  return <PatternDefaults.Provider value={next}>{children}</PatternDefaults.Provider>;
}
function useAppearance(props: PatternAppearance) {
  const defaults = useContext(PatternDefaults);
  const providerTheme = useNativeKitTheme();
  const providerMode = useNativeKitMode();
  const systemMode = useColorScheme();
  const appearance = { ...defaults, ...props };
  const mode: ThemeMode = appearance.mode === "system"
    ? (systemMode === "dark" ? "dark" : "light")
    : appearance.mode === "light" || appearance.mode === "dark"
      ? appearance.mode : providerMode;
  const theme: NativeKitTheme = mode === providerMode ? providerTheme : createTheme(mode);
  const pattern = appearance.pattern ?? "topographic";
  const palette = resolvePatternColors(pattern, theme, mode,
    appearance.palette, appearance.tone, appearance.colors);
  const paletteKey = palette.join("|");
  const xml = useMemo(() => makePatternSvg(pattern, palette, appearance.fit),
    [pattern, paletteKey, appearance.fit]);
  const opacity = patternOpacity(appearance.intensity, appearance.opacity);
  const scale = Number.isFinite(appearance.scale) ? Math.max(0.5, Math.min(4, appearance.scale!)) : 1;
  const rotation = Number.isFinite(appearance.rotation) ? appearance.rotation! : 0;
  const gradientType = appearance.gradient ?? "none";
  const gradientColors = gradientType !== "none"
    ? resolveGradientColors(theme, gradientType, appearance.gradientColors) : null;
  return { appearance, theme, xml, opacity, scale, rotation, gradientColors };
}
export function PatternBackdrop(props: PatternAppearance & { style?: StyleProp<ViewStyle> }) {
  const { style, ...appearance } = props;
  const resolved = useAppearance(appearance);
  const id = "nkpatgrad" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const direction = resolved.appearance.gradientDirection ?? "diagonal";
  const coords = direction === "horizontal" ? ["100%","0%"]
    : direction === "vertical" ? ["0%","100%"] : ["100%","100%"];
  return <View className="absolute inset-0 overflow-hidden" pointerEvents="none" accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants"
    style={[StyleSheet.absoluteFill,{overflow:"hidden"},style]}>
    {resolved.gradientColors ? <Svg pointerEvents="none" width="100%" height="100%"
      style={StyleSheet.absoluteFill}>
      <Defs><LinearGradient id={id} x1="0%" y1="0%" x2={coords[0]} y2={coords[1]}>
        <Stop offset="0%" stopColor={resolved.gradientColors[0]} />
        <Stop offset="100%" stopColor={resolved.gradientColors[1]} />
      </LinearGradient></Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill={"url(#" + id + ")"} />
    </Svg> : null}
    <View style={[StyleSheet.absoluteFill,{
      opacity:resolved.opacity,transform:[
        {scale:resolved.scale},{rotate:resolved.rotation + "deg"},
      ]}]}>
      <SvgXml xml={resolved.xml} width="100%" height="100%" />
    </View>
  </View>;
}
export function PatternCanvas({ children, style, ...pattern }: PatternAppearance & {
  children?: React.ReactNode; style?: StyleProp<ViewStyle>;
}) {
  return <View className="relative overflow-hidden" style={style}>
    <PatternBackdrop {...pattern} />
    {children}
  </View>;
}
export interface PatternSurfaceProps extends PatternAppearance {
  children: React.ReactNode;
  level?: SurfaceLevel;
  padding?: SpaceKey | 0;
  radius?: "sm" | "md" | "lg" | "xl";
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}
export function PatternSurface({
  children, level = "surface", padding = "md", radius = "lg",
  style, contentStyle, ...appearance
}: PatternSurfaceProps) {
  const t = useNativeKitTheme();
  return <Surface level={level} radius={radius} padding={0} style={style}>
    <View className="overflow-hidden" style={{borderRadius:t.radius[radius]}}>
      <PatternBackdrop {...appearance} />
      <View style={[{ padding:padding === 0 ? 0 : t.spacing[padding] },contentStyle]}>
        {children}
      </View>
    </View>
  </Surface>;
}
export function PatternSheetSurface(props: PatternSurfaceProps) {
  return <PatternSurface {...props} level={props.level ?? "floating"} radius={props.radius ?? "xl"} />;
}
export function PatternSection({ title, description, actions, children,
  ...props }: PatternSurfaceProps & {
  title: string; description?: string; actions?: React.ReactNode;
}) {
  const t = useNativeKitTheme();
  return <PatternSurface {...props}>
    <View className="gap-4" style={{gap:t.spacing.md}}>
      <View className="flex-row items-start gap-2" style={{gap:t.spacing.sm}}>
        <View className="flex-1 gap-1" style={{gap:t.spacing.xs}}>
          <NKText variant="heading">{title}</NKText>
          {description ? <NKText tone="muted">{description}</NKText> : null}
        </View>
        {actions}
      </View>
      {children}
    </View>
  </PatternSurface>;
}
export function PatternPlaceholder({ title, message, children, minHeight = 180,
  ...appearance }: PatternAppearance & {
  title:string; message?:string; children?:React.ReactNode; minHeight?:number;
}) {
  const t = useNativeKitTheme();
  return <PatternCanvas {...appearance} style={{
    minHeight,backgroundColor:t.colors.inset,
    borderWidth:1,borderColor:t.colors.border,borderRadius:t.radius.lg,
    justifyContent:"center",alignItems:"center",padding:t.spacing.lg,
  }}>
    <NKText variant="heading" style={{textAlign:"center"}}>{title}</NKText>
    {message ? <NKText tone="muted" style={{textAlign:"center",marginTop:t.spacing.sm}}>
      {message}
    </NKText> : null}
    {children}
  </PatternCanvas>;
}
export function PatternEdge({ edge = "bottom", thickness = 28, ...appearance }:
  PatternAppearance & { edge?: Exclude<PatternPlacement,"background"|"overlay">; thickness?:number }) {
  const bounded = Number.isFinite(thickness) ? Math.max(1,Math.min(200,thickness)) : 28;
  const edgeStyle: ViewStyle = {position:"absolute",overflow:"hidden",
    ...(edge === "top" ? {top:0,left:0,right:0,height:bounded} :
      edge === "bottom" ? {bottom:0,left:0,right:0,height:bounded} :
      edge === "left" ? {left:0,top:0,bottom:0,width:bounded} :
      {right:0,top:0,bottom:0,width:bounded})};
  return <View pointerEvents="none" style={edgeStyle}>
    <PatternBackdrop {...appearance} fit={appearance.fit ?? "cover"} />
  </View>;
}
export function PatternDivider({ thickness = 12, ...appearance }: PatternAppearance & {
  thickness?:number;
}) {
  const t=useNativeKitTheme();
  return <PatternCanvas {...appearance} style={{
    height:Math.max(2,Math.min(80,thickness)),
    borderRadius:t.radius.sm,
    backgroundColor:t.colors.inset,
  }} />;
}
