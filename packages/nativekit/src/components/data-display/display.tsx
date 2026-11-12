import React from "react";
import { Pressable, View } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { Card, NKText } from "../layouts/surface";
import { StatusBadge } from "./data";

export function MetricCard({ label, value, helper, trend, icon }: {
  label: string; value: string; helper?: string; trend?: { label: string; positive?: boolean }; icon?: React.ReactNode;
}) {
  const t = useNativeKitTheme();
  return <Card level="raised">
    <View style={{ gap: t.spacing.sm }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <NKText variant="caption" tone="muted">{label}</NKText>
        {icon}
      </View>
      <NKText variant="title" adjustsFontSizeToFit numberOfLines={1}>{value}</NKText>
      <View style={{ flexDirection: "row", gap: t.spacing.sm, alignItems: "center", flexWrap: "wrap" }}>
        {trend ? <StatusBadge label={trend.label} tone={trend.positive ? "success" : "warning"} /> : null}
        {helper ? <NKText variant="caption" tone="muted">{helper}</NKText> : null}
      </View>
    </View>
  </Card>;
}
export function ListItem({ title, subtitle, leading, trailing, onPress, disabled }: {
  title: string; subtitle?: string; leading?: React.ReactNode; trailing?: React.ReactNode;
  onPress?: () => void; disabled?: boolean;
}) {
  const t = useNativeKitTheme();
  const children = <View style={{ flexDirection: "row", gap: t.spacing.md,
    paddingVertical: t.spacing.md, alignItems: "center" }}>
    {leading}
    <View style={{ flex: 1, gap: 3 }}>
      <NKText variant="label">{title}</NKText>
      {subtitle ? <NKText variant="caption" tone="muted">{subtitle}</NKText> : null}
    </View>
    {trailing}
  </View>;
  return onPress ? <Pressable disabled={disabled} onPress={onPress} accessibilityRole="button"
    accessibilityLabel={title} style={{ opacity: disabled ? 0.5 : 1 }}>{children}</Pressable> : children;
}
export function DescriptionList({ items }: {
  items: readonly { label: string; value: string }[];
}) {
  const t = useNativeKitTheme();
  return <View style={{ gap: t.spacing.md }}>
    {items.map((item, index) => <View key={index} style={{ flexDirection: "row", gap: t.spacing.md }}>
      <NKText tone="muted" style={{ flex: 1 }}>{item.label}</NKText>
      <NKText style={{ flex: 2, textAlign: "right" }}>{item.value}</NKText>
    </View>)}
  </View>;
}
