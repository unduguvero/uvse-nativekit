import { Box as View } from "@uvse/nativekit/ui/box";
import React from "react";

import Svg, { Circle } from "react-native-svg";
import { NKText, useNativeKitTheme } from "@uvse/nativekit";

export function ProgressRing({ value, max = 100, size = 100, thickness = 9,
  label = "Progress", showValue = true }: {
  value: number; max?: number; size?: number; thickness?: number;
  label?: string; showValue?: boolean;
}) {
  const t = useNativeKitTheme();
  const safeSize = Math.max(48, size);
  const safeThickness = Math.max(2, Math.min(thickness, safeSize / 3));
  const ratio = max > 0 && Number.isFinite(value) ? Math.max(0, Math.min(1, value / max)) : 0;
  const r = (safeSize - safeThickness) / 2;
  const circumference = 2 * Math.PI * r;
  const percent = Math.round(ratio * 100);
  return <View accessible accessibilityRole="progressbar" accessibilityLabel={label}
    accessibilityValue={{ min: 0, max: 100, now: percent }}
    style={{ width: safeSize, height: safeSize, justifyContent: "center", alignItems: "center" }}>
    <Svg width={safeSize} height={safeSize} viewBox={"0 0 " + safeSize + " " + safeSize}>
      <Circle cx={safeSize / 2} cy={safeSize / 2} r={r} stroke={t.colors.inset}
        strokeWidth={safeThickness} fill="none" />
      <Circle cx={safeSize / 2} cy={safeSize / 2} r={r} stroke={t.colors.primary}
        strokeWidth={safeThickness} fill="none" rotation={-90}
        originX={safeSize / 2} originY={safeSize / 2}
        strokeLinecap="round"
        strokeDasharray={[circumference * ratio, circumference * (1 - ratio)]} />
    </Svg>
    {showValue ? <View style={{ position: "absolute" }}><NKText variant="label">{percent}%</NKText></View> : null}
  </View>;
}
