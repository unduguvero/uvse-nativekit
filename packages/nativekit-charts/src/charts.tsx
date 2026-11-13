import { Box as View } from "@uvse/nativekit/ui/box";
import React from "react";

import Svg, { Defs, LinearGradient, Stop, Path, Rect, Circle } from "react-native-svg";
import { NKText, useNativeKitTheme } from "@uvse/nativekit";
import { chartSummary, normalizedPoints, type ChartPoint } from "./geometry";

export type ChartProps = {
  data: readonly ChartPoint[]; title: string;
  width?: number; height?: number; color?: string;
};
export function LineChart({ data, title, width = 320, height = 150, color }: ChartProps) {
  const t = useNativeKitTheme();
  const tone = color ?? t.colors.primary;
  const points = normalizedPoints(data, width - 24, height - 28);
  const path = points.map((p, i) => (i === 0 ? "M" : "L") + (p.x + 12) + "," + (p.y + 12)).join(" ");
  return <View className="gap-2" accessible accessibilityRole="image" accessibilityLabel={chartSummary(data, title)}>
    <NKText variant="label">{title}</NKText>
    {points.length === 0 ? <NKText tone="muted">No data</NKText> :
      <Svg width={width} height={height}>
        <Path d={path} stroke={tone} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => <Circle key={i} cx={p.x + 12} cy={p.y + 12} r={3.5} fill={tone} />)}
      </Svg>}
  </View>;
}
export function BarChart({ data, title, width = 320, height = 150, color }: ChartProps) {
  const t = useNativeKitTheme();
  const tone = color ?? t.colors.primary;
  const finite = data.filter((p) => Number.isFinite(p.value));
  const max = Math.max(1, ...finite.map((p) => Math.max(0, p.value)));
  const barWidth = finite.length ? (width - 16) / finite.length : 0;
  return <View className="gap-2" accessible accessibilityRole="image" accessibilityLabel={chartSummary(data, title)}>
    <NKText variant="label">{title}</NKText>
    {!finite.length ? <NKText tone="muted">No data</NKText> :
      <Svg width={width} height={height}>
        {finite.map((p, index) => {
          const h = Math.max(0, p.value) / max * (height - 16);
          return <Rect key={index} x={index * barWidth + 6} y={height - h - 4}
            width={Math.max(2, barWidth - 12)} height={h} rx={5} fill={tone} />;
        })}
      </Svg>}
  </View>;
}
export function GradientPanel({
  children, colors, radius = 18, padding = 20,
}: { children: React.ReactNode; colors?: readonly [string, string]; radius?: number; padding?: number }) {
  const t = useNativeKitTheme();
  const start = colors?.[0] ?? t.colors.primary;
  const end = colors?.[1] ?? t.colors.focus;
  return <View className="relative overflow-hidden" style={{ borderRadius: radius, padding }}>
    <Svg pointerEvents="none" style={{ position: "absolute", width: "100%", height: "100%" }}>
      <Defs><LinearGradient id="nk-fill" x1="0%" y1="0%" x2="100%" y2="100%">
        <Stop offset="0%" stopColor={start} /><Stop offset="100%" stopColor={end} />
      </LinearGradient></Defs>
      <Rect width="100%" height="100%" fill="url(#nk-fill)" />
    </Svg>
    {children}
  </View>;
}
