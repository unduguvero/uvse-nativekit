import { Box as View } from "../../ui/box";
import React from "react";
import { Pressable, type StyleProp, type ViewStyle } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { Divider, NKText } from "./surface";

export function Section({ children, style, inset = false }: {
  children: React.ReactNode; style?: StyleProp<ViewStyle>; inset?: boolean;
}) {
  const t = useNativeKitTheme();
  return <View style={[{ gap: t.spacing.md, padding: inset ? t.spacing.md : 0 }, style]}>{children}</View>;
}
export function SectionHeader({ title, description, actions, trailing }: {
  title: string; description?: string; actions?: React.ReactNode; trailing?: React.ReactNode;
}) {
  const t = useNativeKitTheme();
  return <View style={{ flexDirection: "row", alignItems: "flex-start", gap: t.spacing.md }}>
    <View style={{ flex: 1, gap: t.spacing.xs }}>
      <NKText variant="heading">{title}</NKText>
      {description ? <SectionDescription>{description}</SectionDescription> : null}
    </View>
    {actions ? <SectionActions>{actions}</SectionActions> : trailing}
  </View>;
}
export function SectionDescription({ children }: { children: React.ReactNode }) {
  return <NKText variant="body" tone="muted">{children}</NKText>;
}
export function SectionActions({ children }: { children: React.ReactNode }) {
  const t = useNativeKitTheme();
  return <View style={{ flexDirection: "row", alignItems: "center", flexWrap: "wrap",
    gap: t.spacing.sm }}>{children}</View>;
}
export function SectionDivider({ label }: { label?: string }) {
  const t = useNativeKitTheme();
  if (!label) return <Divider />;
  return <View style={{ flexDirection: "row", alignItems: "center", gap: t.spacing.sm }}>
    <View style={{ flex: 1 }}><Divider /></View>
    <NKText variant="caption" tone="muted">{label}</NKText>
    <View style={{ flex: 1 }}><Divider /></View>
  </View>;
}
