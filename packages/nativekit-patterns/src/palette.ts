import type { NativeKitTheme, ThemeMode } from "@uvse/nativekit/theme";
import { patternCatalog, type PatternName, type PatternFit } from "./catalog";

export type PatternPalette = "auto" | "monochrome" | "brand" | "vibrant"
  | "sunset" | "ocean" | "forest" | "original";
export type PatternIntensity = "ambient" | "subtle" | "balanced" | "strong" | "vivid";
export type PatternTone = "neutral" | "primary" | "info" | "success" | "warning" | "danger";

const palettes: Record<Exclude<PatternPalette, "auto" | "monochrome" | "brand" | "original">, readonly string[]> = {
  vibrant: ["#FF6242","#FFDC09","#00C9F2","#26468B","#D33367","#36868E","#F1E3CF","#E45865"],
  sunset: ["#8F3D70","#F68B68","#F7BC74","#CF5476","#FFF1CF","#7E3968","#E26B5E","#B7496B"],
  ocean: ["#006F84","#30B6C7","#96E2E0","#19467D","#4D81C1","#B3DAED","#3B9D9B","#173652"],
  forest: ["#28594D","#409981","#9FCCB7","#D9E9CC","#577D59","#D0AD69","#254B41","#E3EFE6"],
};
export function isHexColor(color: string): boolean {
  return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(color);
}
export function clampOpacity(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}
export function patternOpacity(intensity: PatternIntensity = "ambient", explicit?: number): number {
  if (explicit !== undefined) return clampOpacity(explicit);
  return ({ ambient: 0.10, subtle: 0.18, balanced: 0.32, strong: 0.62, vivid: 0.9 })[intensity];
}
function repeat<T>(colors: readonly T[], length: number): T[] {
  return Array.from({length},(_,index)=>colors[index % colors.length]!);
}
export function resolvePatternColors(
  pattern: PatternName, theme: NativeKitTheme, mode: ThemeMode,
  palette: PatternPalette = "auto", tone: PatternTone = "neutral",
  customColors?: readonly string[],
): string[] {
  const metadata = patternCatalog[pattern];
  const c = theme.colors;
  const neutral = mode === "dark" ? [
    c.borderStrong,c.muted,c.primary,c.foreground,c.border,c.info,c.secondary,c.success,
  ] : [c.borderStrong,c.muted,c.primary,c.border,c.info,c.foreground,c.secondary,c.success];
  const toneColor = tone === "neutral" ? c.muted : c[tone];
  const base = palette === "original" ? metadata.originalColors
    : palette === "monochrome" ? [toneColor,c.borderStrong,c.border,c.muted]
    : palette === "brand" ? [c.primary,c.info,c.secondary,c.success,c.warning,c.foreground]
    : palette !== "auto" ? palettes[palette]
    : tone === "neutral" ? neutral
    : [toneColor,c.borderStrong,c.secondary,c.muted,c.foreground,c.border];
  const colors = customColors?.length ? customColors : base;
  if (!colors.length || colors.some(color => !isHexColor(color))) {
    throw new Error("SVG pattern colors must be valid hexadecimal values");
  }
  return repeat(colors, metadata.slots);
}
export function makePatternSvg(
  pattern: PatternName, colors: readonly string[], fit: PatternFit = "cover",
): string {
  const metadata = patternCatalog[pattern];
  if (!metadata) throw new Error("Unknown pattern: " + pattern);
  if (colors.length < metadata.slots) throw new Error("Not enough pattern color slots");
  if (colors.some(color=>!isHexColor(color))) throw new Error("Unsafe SVG pattern color");
  const aspect = fit === "stretch" ? "none"
    : fit === "contain" ? "xMidYMid meet" : "xMidYMid slice";
  // Geometry is generated from sanitised local paths only; never accept arbitrary XML.
  const content = metadata.geometry.replace(/\{\{c(\d+)\}\}/g, (_matched, index: string) => {
    const color = colors[Number(index)];
    if (!color || !isHexColor(color)) throw new Error("Invalid pattern color slot " + index);
    return color;
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1600 1200" ' +
    'preserveAspectRatio="' + aspect + '">' + content + '</svg>';
}
export function resolveGradientColors(
  theme: NativeKitTheme, palette: "soft" | "brand" | "ocean" | "sunset" | "forest",
  custom?: readonly [string,string],
): [string,string] {
  const colors: [string,string] = custom ? [...custom] as [string,string] :
    palette === "soft" ? [theme.colors.surface,theme.colors.inset]
    : palette === "brand" ? [theme.colors.secondary,theme.colors.surface]
    : palette === "ocean" ? ["#0E5279","#1D9A9A"]
    : palette === "forest" ? ["#194B40","#6D9F69"]
    : ["#9C426C","#E59C75"];
  if (colors.some(c=>!isHexColor(c))) throw new Error("Invalid gradient color");
  return colors;
}
