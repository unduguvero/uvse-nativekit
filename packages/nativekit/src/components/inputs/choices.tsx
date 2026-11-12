import React from "react";
import { Pressable, View } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText } from "../layouts/surface";

export interface Choice { value: string; label: string; description?: string; disabled?: boolean }
export function CheckboxField({ label, description, checked, onChange, disabled }: {
  label: string; description?: string; checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean;
}) {
  const t = useNativeKitTheme();
  return <Pressable disabled={disabled} accessibilityRole="checkbox" accessibilityLabel={label}
    accessibilityState={{ checked, disabled }} onPress={() => onChange(!checked)}
    style={{ flexDirection: "row", gap: t.spacing.sm, alignItems: "center", minHeight: 44, opacity: disabled ? 0.5 : 1 }}>
    <View style={{ width: 22, height: 22, borderRadius: 5, borderWidth: 2,
      borderColor: checked ? t.colors.primary : t.colors.borderStrong,
      alignItems: "center", justifyContent: "center",
      backgroundColor: checked ? t.colors.primary : t.colors.surface }}>
      {checked ? <NKText style={{ color: t.colors.onPrimary, fontSize: 13 }}>✓</NKText> : null}
    </View>
    <View style={{ flex: 1 }}>
      <NKText variant="label">{label}</NKText>
      {description ? <NKText variant="caption" tone="muted">{description}</NKText> : null}
    </View>
  </Pressable>;
}
export function RadioGroup({ label, options, value, onChange }: {
  label: string; options: readonly Choice[]; value: string; onChange: (value: string) => void;
}) {
  const t = useNativeKitTheme();
  return <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ gap: 6 }}>
    <NKText variant="label">{label}</NKText>
    {options.map((item) => <Pressable key={item.value} accessibilityRole="radio"
      accessibilityState={{ selected: value === item.value, disabled: item.disabled }}
      disabled={item.disabled} onPress={() => onChange(item.value)}
      style={{ flexDirection: "row", minHeight: 44, alignItems: "center", gap: t.spacing.sm,
        opacity: item.disabled ? 0.5 : 1 }}>
      <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2,
        borderColor: value === item.value ? t.colors.primary : t.colors.borderStrong,
        alignItems: "center", justifyContent: "center" }}>
        {value === item.value ? <View style={{ width: 10, height: 10, borderRadius: 5,
          backgroundColor: t.colors.primary }} /> : null}
      </View>
      <View style={{ flex: 1 }}>
        <NKText>{item.label}</NKText>
        {item.description ? <NKText tone="muted" variant="caption">{item.description}</NKText> : null}
      </View>
    </Pressable>)}
  </View>;
}
export function SegmentedControl({ options, value, onChange }: {
  options: readonly Choice[]; value: string; onChange: (value: string) => void;
}) {
  const t = useNativeKitTheme();
  return <View style={{ flexDirection: "row", padding: 4, backgroundColor: t.colors.inset,
    borderRadius: t.radius.md, gap: 3 }}>
    {options.map((item) => <Pressable key={item.value} disabled={item.disabled}
      accessibilityRole="tab" accessibilityState={{ selected: item.value === value, disabled: item.disabled }}
      onPress={() => onChange(item.value)}
      style={{ flex: 1, minHeight: 40, padding: t.spacing.sm, justifyContent: "center", alignItems: "center",
        backgroundColor: item.value === value ? t.colors.surface : "transparent",
        borderRadius: t.radius.sm, opacity: item.disabled ? 0.5 : 1 }}>
      <NKText variant="caption" style={{ color: item.value === value ? t.colors.foreground : t.colors.muted,
        fontWeight: item.value === value ? "700" : "400" }}>{item.label}</NKText>
    </Pressable>)}
  </View>;
}
