import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { NKText } from "../layouts/surface";
import { useNativeKitTheme } from "../../providers/provider";

export type Crumb = { id: string; label: string; onPress?: () => void };
export function Breadcrumbs({ items }: { items: readonly Crumb[] }) {
  const t = useNativeKitTheme();
  return <ScrollView horizontal showsHorizontalScrollIndicator={false}
    accessibilityLabel="Breadcrumb navigation"
    contentContainerStyle={{ alignItems: "center", gap: t.spacing.sm }}>
    {items.map((item, index) => <View key={item.id} style={{ flexDirection: "row",
      alignItems: "center", gap: t.spacing.sm, minHeight: 36 }}>
      {index > 0 ? <NKText tone="muted">/</NKText> : null}
      <Pressable disabled={!item.onPress} onPress={item.onPress} accessibilityRole="link">
        <NKText variant="caption" style={{ color: item.onPress ? t.colors.primary : t.colors.foreground,
          fontWeight: index === items.length - 1 ? "700" : "400" }}>{item.label}</NKText>
      </Pressable>
    </View>)}
  </ScrollView>;
}
