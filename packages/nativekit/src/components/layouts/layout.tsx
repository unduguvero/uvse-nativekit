import React from "react";
import { useWindowDimensions } from "react-native";
import { Box } from "../../ui/box";
import { useNativeKitTheme } from "../../providers/provider";
import { sizeFromWidth } from "../../theme/breakpoints";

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
  return <Box style={{ flex: 1, flexDirection: expanded ? "row" : "column",
    backgroundColor: t.colors.canvas }}>
    {expanded ? <Box style={{ width: 220, padding: t.spacing.md }}>{navigationRail ?? navigation}</Box> : null}
    <Box style={{ flex: 1 }}>
      {header}
      <Box style={{ flex: 1 }}>{children}</Box>
      {!expanded ? navigation : null}
    </Box>
  </Box>;
}
