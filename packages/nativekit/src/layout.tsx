import React from "react";
import { View, useWindowDimensions } from "react-native";
import { useNativeKitTheme } from "./provider";
import { sizeFromWidth } from "./breakpoints";

export function useAdaptiveLayout() {
  const { width, height, fontScale } = useWindowDimensions();
  return { width, height, fontScale, size: sizeFromWidth(width), landscape: width > height };
}
export function AdaptiveShell({
  children, navigation, navigationRail, header,
}: { children: React.ReactNode; navigation: React.ReactNode; navigationRail?: React.ReactNode; header?: React.ReactNode }) {
  const { size } = useAdaptiveLayout();
  const t = useNativeKitTheme();
  const expanded = size === "expanded";
  return <View style={{ flex: 1, flexDirection: expanded ? "row" : "column",
    backgroundColor: t.colors.canvas }}>
    {expanded ? <View style={{ width: 220, padding: t.spacing.md }}>{navigationRail ?? navigation}</View> : null}
    <View style={{ flex: 1 }}>
      {header}
      <View style={{ flex: 1 }}>{children}</View>
      {!expanded ? navigation : null}
    </View>
  </View>;
}
