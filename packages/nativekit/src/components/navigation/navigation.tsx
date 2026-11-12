import { Box as View } from "../../ui/box";
import React from "react";
import { Pressable, ScrollView } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText } from "../layouts/surface";
import type { ComponentDensity } from "../../theme/variant-contract";
import { densityScale } from "../../theme/variant-contract";

/** An icon node, or a renderer that receives the authoritative selected state.
 * activeIcon takes precedence when selected; this avoids duplicating tabs/routes. */
export type NavigationIcon = React.ReactNode | ((active: boolean) => React.ReactNode);
export type NavigationItem = {
  key: string;
  label: string;
  /** Normal/unselected icon, or a theme-aware state renderer. */
  icon?: NavigationIcon;
  /** Optional alternative icon when this tab is selected. */
  activeIcon?: NavigationIcon;
  disabled?: boolean;
};
/** Resolves the glyph without storing a second navigation state. */
export function renderNavigationIcon(item: NavigationItem, active: boolean): React.ReactNode {
  const chosen = active && item.activeIcon !== undefined ? item.activeIcon : item.icon;
  return typeof chosen === "function" ? chosen(active) : chosen;
}
export interface NavigationProps {
  items: readonly NavigationItem[]; value: string; onChange: (value: string) => void;
}
export type TabsVariant = "underline" | "pill" | "segmented";
export function Tabs({ items, value, onChange, variant = "underline", size = "md",
  density = "comfortable" }: NavigationProps & {
  variant?: TabsVariant; size?: "sm" | "md" | "lg"; density?: ComponentDensity;
}) {
  const t=useNativeKitTheme();
  const py=size==="sm"?t.spacing.xs:size==="lg"?t.spacing.md:t.spacing.sm;
  const px=Math.round(t.spacing.md*densityScale[density]);
  return <ScrollView horizontal showsHorizontalScrollIndicator={false}
    contentContainerStyle={{flexDirection:"row",gap:variant==="segmented"?2:t.spacing.sm,
      backgroundColor:variant==="segmented"?t.colors.inset:"transparent",
      padding:variant==="segmented"?t.spacing.xs:0,paddingVertical:t.spacing.xs,
      borderRadius:t.radius.md}}>
    {items.map((item)=>{
      const selected=value===item.key;
      return <Pressable key={item.key} disabled={item.disabled}
        accessibilityRole="tab" accessibilityState={{selected,disabled:item.disabled}}
        onPress={()=>onChange(item.key)}
        style={{
          minHeight:44,paddingVertical:py,paddingHorizontal:px,
          borderBottomWidth:variant==="underline"?(selected?3:1):0,
          borderColor:selected?t.colors.primary:t.colors.border,
          borderRadius:variant==="pill"?t.radius.full:variant==="segmented"?t.radius.sm:0,
          backgroundColor:variant==="pill"&&selected?t.colors.secondary
            :variant==="segmented"&&selected?t.colors.surface:"transparent",
          opacity:item.disabled?0.5:1,
          justifyContent:"center",alignItems:"center",
        }}>
        <View style={{ flexDirection: "row", gap: t.spacing.xs, alignItems: "center",
          justifyContent: "center" }}>
          {item.icon !== undefined || item.activeIcon !== undefined
            ? <View>{renderNavigationIcon(item, selected)}</View> : null}
          <NKText variant="label" style={{
            color:selected&&variant!=="underline"?t.colors.primary
              :selected?t.colors.foreground:t.colors.muted,
          }}>{item.label}</NKText>
        </View>
      </Pressable>;
    })}
  </ScrollView>;
}
export function NavigationBar({ items, value, onChange, vertical = false }: NavigationProps & { vertical?: boolean }) {
  const t = useNativeKitTheme();
  return <View accessibilityRole="tablist" style={{
    flexDirection: vertical ? "column" : "row",
    gap: t.spacing.xs, padding: t.spacing.sm, backgroundColor: t.colors.surface,
    borderColor: t.colors.border, borderWidth: 1, borderRadius: t.radius.lg,
  }}>
    {items.map((item) => {
      const selected = value === item.key;
      return <Pressable key={item.key} accessibilityRole="tab" disabled={item.disabled}
        accessibilityState={{ selected, disabled: item.disabled }} onPress={() => onChange(item.key)}
        style={{ flex: vertical ? undefined : 1, alignItems: "center", justifyContent: "center",
          minHeight: 48, borderRadius: t.radius.md, padding: t.spacing.sm, gap: 3,
          backgroundColor: selected ? t.colors.secondary : "transparent", opacity: item.disabled ? 0.45 : 1 }}>
        {renderNavigationIcon(item, selected)}
        <NKText variant="caption" style={{ color: selected ? t.colors.onSecondary : t.colors.muted,
          textAlign: "center" }}>{item.label}</NKText>
      </Pressable>;
    })}
  </View>;
}

export type DataColumn<T> = { key: keyof T & string; heading: string; format?: (value: T[keyof T], row: T) => string };
export function DataTable<T extends object>({
  rows, columns, keyExtractor, emptyMessage = "No records",
}: {
  rows: readonly T[]; columns: readonly DataColumn<T>[];
  keyExtractor: (row: T, index: number) => string; emptyMessage?: string;
}) {
  const t = useNativeKitTheme();
  if (!rows.length) return <NKText tone="muted">{emptyMessage}</NKText>;
  return <ScrollView horizontal>
    <View style={{ minWidth: 320, borderWidth: 1, borderColor: t.colors.border, borderRadius: t.radius.md }}>
      <View style={{ flexDirection: "row", backgroundColor: t.colors.inset, paddingVertical: 12 }}>
        {columns.map((column) => <View key={column.key} style={{ width: 140, paddingHorizontal: 10 }}>
          <NKText variant="label">{column.heading}</NKText>
        </View>)}
      </View>
      {rows.map((row, index) => <View key={keyExtractor(row, index)} style={{ flexDirection: "row",
        borderTopColor: t.colors.border, borderTopWidth: 1, paddingVertical: 10 }}>
        {columns.map((column) => <View key={column.key} style={{ width: 140, paddingHorizontal: 10 }}>
          <NKText variant="caption">{column.format
            ? column.format(row[column.key], row)
            : String(row[column.key] ?? "")}</NKText>
        </View>)}
      </View>)}
    </View>
  </ScrollView>;
}
