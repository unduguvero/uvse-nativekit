import { Box as View } from "@uvse/nativekit/ui/box";
import React from "react";

import Svg, { Circle, G } from "react-native-svg";
import { NKText, useNativeKitTheme } from "@uvse/nativekit";
import { chartSummary, type ChartPoint } from "./geometry";

export type DonutChartProps = {
  title: string; data: readonly ChartPoint[]; size?: number; thickness?: number;
  colors?: readonly string[]; showLegend?: boolean;
};
/** SVG ring with a deterministic legend. Negative/invalid values are intentionally excluded. */
export function DonutChart({ title, data, size = 180, thickness = 22,
  colors, showLegend = true }: DonutChartProps) {
  const t = useNativeKitTheme();
  const values = data.filter((p) => Number.isFinite(p.value) && p.value > 0);
  const total = values.reduce((sum, p) => sum + p.value, 0);
  const safeSize = Math.max(64, size);
  const safeThickness = Math.min(Math.max(3, thickness), safeSize / 3);
  const radius = (safeSize - safeThickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let running = 0;
  const palette = colors?.length ? colors : [
    t.colors.primary, t.colors.info, t.colors.success, t.colors.warning, t.colors.muted,
  ];
  return <View style={{ gap: t.spacing.md }} accessible
    accessibilityLabel={chartSummary(values, title)} accessibilityRole="image">
    <NKText variant="label">{title}</NKText>
    {!total ? <NKText tone="muted">No data</NKText> : <>
      <Svg width={safeSize} height={safeSize} viewBox={"0 0 " + safeSize + " " + safeSize}>
        <Circle cx={safeSize / 2} cy={safeSize / 2} r={radius} stroke={t.colors.inset}
          strokeWidth={safeThickness} fill="none" />
        <G rotation={-90} originX={safeSize / 2} originY={safeSize / 2}>
          {values.map((point, index) => {
            const length = point.value / total * circumference;
            const offset = -running;
            running += length;
            return <Circle key={index} cx={safeSize / 2} cy={safeSize / 2} r={radius}
              stroke={palette[index % palette.length] ?? t.colors.primary}
              strokeWidth={safeThickness} strokeDasharray={[length, circumference - length]}
              strokeDashoffset={offset} fill="none" />;
          })}
        </G>
      </Svg>
      {showLegend ? <View className="gap-2">
        {values.map((point, index) => <View key={index} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <View style={{ width: 9, height: 9, borderRadius: 5,
            backgroundColor: palette[index % palette.length] ?? t.colors.primary }} />
          <NKText variant="caption" style={{ flex: 1 }}>{point.label}</NKText>
          <NKText variant="caption" tone="muted">{Math.round(point.value / total * 100)}%</NKText>
        </View>)}
      </View> : null}
    </>}
  </View>;
}
