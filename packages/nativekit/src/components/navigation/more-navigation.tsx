import React from "react";
import { View } from "react-native";
import { NKText } from "../layouts/surface";
import { useNativeKitTheme } from "../../providers/provider";
import { NavigationBar, type NavigationProps } from "./navigation";

export function BottomNavigation(props: NavigationProps) {
  return <NavigationBar {...props} />;
}
export function NavigationRail(props: NavigationProps) {
  return <NavigationBar {...props} vertical />;
}
export function Sidebar({ title, ...props }: NavigationProps & { title?: string }) {
  const t = useNativeKitTheme();
  return <View style={{ gap: t.spacing.lg, padding: t.spacing.md, backgroundColor: t.colors.surface,
    borderRightWidth: 1, borderColor: t.colors.border }}>
    {title ? <NKText variant="heading">{title}</NKText> : null}
    <NavigationRail {...props} />
  </View>;
}
export function TopBar({ title, subtitle, leading, trailing }: {
  title: string; subtitle?: string; leading?: React.ReactNode; trailing?: React.ReactNode;
}) {
  const t = useNativeKitTheme();
  return <View style={{ flexDirection: "row", alignItems: "center", gap: t.spacing.md,
    minHeight: 56, paddingHorizontal: t.spacing.md, backgroundColor: t.colors.surface,
    borderBottomColor: t.colors.border, borderBottomWidth: 1 }}>
    {leading}
    <View style={{ flex: 1 }}>
      <NKText variant="heading">{title}</NKText>
      {subtitle ? <NKText variant="caption" tone="muted">{subtitle}</NKText> : null}
    </View>
    {trailing}
  </View>;
}
