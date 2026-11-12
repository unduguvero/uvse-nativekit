import { Box as View } from "@uvse/nativekit/ui/box";
import React from "react";

import { NKText, useNativeKitTheme } from "@uvse/nativekit";

export type LegendItem = { id: string; label: string; value?: string; color: string };
export function ChartLegend({ items, direction = "vertical" }: {
  items: readonly LegendItem[]; direction?: "vertical" | "horizontal";
}) {
  const t = useNativeKitTheme();
  return <View style={{ flexDirection: direction === "horizontal" ? "row" : "column",
    flexWrap: "wrap", gap: t.spacing.md }} accessible>
    {items.map((item) => <View key={item.id} style={{ flexDirection: "row",
      alignItems: "center", gap: t.spacing.sm }}>
      <View style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: item.color }} />
      <NKText variant="caption">{item.label}</NKText>
      {item.value ? <NKText variant="caption" tone="muted">{item.value}</NKText> : null}
    </View>)}
  </View>;
}
export function ChartTooltip({ label, value, detail }: {
  label: string; value: string; detail?: string;
}) {
  const t = useNativeKitTheme();
  return <View className="rounded-xl border border-border bg-card gap-1" accessible accessibilityLabel={label + ": " + value}
    style={{ padding: t.spacing.sm, borderRadius: t.radius.sm,
      borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.raised,
      gap: 3 }}>
    <NKText variant="caption" tone="muted">{label}</NKText>
    <NKText variant="label">{value}</NKText>
    {detail ? <NKText variant="caption" tone="muted">{detail}</NKText> : null}
  </View>;
}
