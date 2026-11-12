import React from "react";
import { View } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { Card } from "../layouts/surface";
import { Skeleton } from "../motion/motion";

export function ListSkeleton({ rows = 5 }: { rows?: number }) {
  const t = useNativeKitTheme();
  return <View style={{ gap: t.spacing.md }}>
    {Array.from({ length: Math.max(1, Math.min(rows, 20)) }, (_, i) =>
      <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: t.spacing.md }}>
        <Skeleton width={42} height={42} radius={12} />
        <View style={{ flex: 1, gap: 8 }}>
          <Skeleton width="65%" height={15} />
          <Skeleton width="90%" height={12} />
        </View>
      </View>)}
  </View>;
}
export function TableSkeleton({ rows = 4, columns = 3 }: { rows?: number; columns?: number }) {
  const t = useNativeKitTheme();
  return <Card level="surface">
    {Array.from({ length: Math.max(1, Math.min(rows, 20)) }, (_, i) =>
      <View key={i} style={{ flexDirection: "row", gap: t.spacing.md, marginBottom: t.spacing.md }}>
        {Array.from({ length: Math.max(1, Math.min(columns, 8)) }, (_, j) =>
          <View key={j} style={{ flex: 1 }}><Skeleton height={16} /></View>)}
      </View>)}
  </Card>;
}
export function FormSkeleton({ fields = 3 }: { fields?: number }) {
  const t = useNativeKitTheme();
  return <View style={{ gap: t.spacing.lg }}>
    {Array.from({ length: Math.max(1, Math.min(fields, 12)) }, (_, i) =>
      <View key={i} style={{ gap: t.spacing.sm }}>
        <Skeleton width="35%" height={13} />
        <Skeleton height={48} radius={t.radius.md} />
      </View>)}
  </View>;
}
export function ChartSkeleton() {
  return <View style={{ gap: 12 }}><Skeleton width="50%" height={18} />
    <Skeleton height={140} radius={16} /></View>;
}
