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
export type TabsVariant = "underline" | "pill" | "segmented" | "capsule";
export function Tabs({ items, value, onChange, variant = "underline", size = "md",
  density = "comfortable" }: NavigationProps & {
  variant?: TabsVariant; size?: "sm" | "md" | "lg"; density?: ComponentDensity;
}) {
  const t=useNativeKitTheme();
  const py=size==="sm"?t.spacing.xs:size==="lg"?t.spacing.md:t.spacing.sm;
  const px=Math.round(t.spacing.md*densityScale[density]);
  return <ScrollView horizontal showsHorizontalScrollIndicator={false}
    contentContainerStyle={{flexDirection:"row",gap:variant==="segmented"||variant==="capsule"?2:t.spacing.sm,
      backgroundColor:variant==="segmented"||variant==="capsule"?t.colors.inset:"transparent",
      padding:variant==="segmented"||variant==="capsule"?t.spacing.xs:0,paddingVertical:t.spacing.xs,
      borderRadius:variant==="capsule"?t.radius.full:t.radius.md}}>
    {items.map((item)=>{
      const selected=value===item.key;
      return <Pressable key={item.key} disabled={item.disabled}
        accessibilityRole="tab" accessibilityState={{selected,disabled:item.disabled}}
        onPress={()=>onChange(item.key)}
        style={{
          minHeight:44,paddingVertical:py,
          borderBottomWidth:variant==="underline"?(selected?3:1):0,
          borderColor:selected?t.colors.primary:t.colors.border,
          borderRadius:variant==="pill"||variant==="capsule"?t.radius.full:variant==="segmented"?t.radius.sm:0,
          paddingHorizontal:variant==="capsule"?Math.max(14,px):px,
          backgroundColor:variant==="capsule"&&selected?t.colors.primary
            :variant==="pill"&&selected?t.colors.secondary
            :variant==="segmented"&&selected?t.colors.surface:"transparent",
          opacity:item.disabled?0.5:1,
          justifyContent:"center",alignItems:"center",
        }}>
        <View style={{ flexDirection: "row", gap: t.spacing.xs, alignItems: "center",
          justifyContent: "center" }}>
          {item.icon !== undefined || item.activeIcon !== undefined
            ? <View>{renderNavigationIcon(item, selected)}</View> : null}
          <NKText variant="label" style={{
            color:variant==="capsule"&&selected?t.colors.onPrimary:
              selected&&variant==="pill"?t.colors.onSecondary:
              selected&&variant==="segmented"?t.colors.foreground
              :selected?t.colors.primary:t.colors.muted,
          }}>{item.label}</NKText>
        </View>
      </Pressable>;
    })}
  </ScrollView>;
}
/** Bottom navigation destinations with a whole-item selected state.
 * A host may feature one destination without changing its route or selection.
 * Route selection stays controlled by the host application. */
export function NavigationBar({ items, value, onChange, vertical = false,
  variant = "standard", bottomInset = 0, featuredKey, featuredTone = "primary",
}: NavigationProps & {
  vertical?: boolean; variant?: "standard" | "dock"; bottomInset?: number;
  featuredKey?: string;
  featuredTone?: "primary" | "accent";
}) {
  const t = useNativeKitTheme();
  const dock = variant === "dock" && !vertical;
  const featuredColor = featuredTone === "accent" ? t.colors.accent : t.colors.primary;
  return <View accessibilityRole="tablist" style={{
    flexDirection: vertical ? "column" : "row",
    alignItems: dock ? "stretch" : undefined,
    gap: dock ? 4 : t.spacing.xs,
    paddingHorizontal: dock ? 8 : t.spacing.sm,
    paddingTop: dock ? 8 : t.spacing.sm,
    paddingBottom: dock ? Math.max(bottomInset, 8) + 5 : t.spacing.sm,
    backgroundColor: t.colors.surface,
    borderColor: t.colors.border,
    borderTopWidth: dock ? 1 : undefined,
    borderWidth: dock ? undefined : 1,
    borderRadius: dock ? 0 : t.radius.lg,
  }}>
    {items.map(item => {
      const selected = value === item.key;
      const featured = item.key === featuredKey;
      const glyph = renderNavigationIcon(item, selected);
      return <Pressable key={item.key} accessibilityRole="tab" disabled={item.disabled}
        accessibilityLabel={item.label}
        accessibilityHint={featured ? "Primary destination" : undefined}
        accessibilityState={{ selected, disabled: item.disabled }} onPress={() => onChange(item.key)}
        style={({ pressed }) => ({
          flex: vertical ? undefined : 1,
          alignItems: "center", justifyContent: "center",
          minHeight: dock ? (featured ? 80 : 68) : 48,
          paddingVertical: dock ? 7 : t.spacing.sm,
          paddingHorizontal: dock ? 2 : t.spacing.xs,
          borderRadius: dock ? t.radius.lg : t.radius.md,
          gap: dock ? 5 : 3,
          opacity: item.disabled ? 0.45 : pressed ? 0.8 : 1,
          // Preserve the raised feature circle; other selected tabs get a full surface.
          backgroundColor: selected && !featured ? t.colors.secondary : "transparent",
        })}>
        <View style={{
          minWidth: featured ? (dock ? 48 : 42) : dock ? 34 : 28,
          minHeight: featured ? (dock ? 48 : 42) : dock ? 30 : 28,
          alignItems: "center", justifyContent: "center",
          backgroundColor: featured ? featuredColor : "transparent",
          borderRadius: featured ? (dock ? t.radius.full : t.radius.md) : 0,
          borderWidth: dock && featured ? 3 : 0,
          borderColor: dock && featured ? t.colors.surface : "transparent",
          elevation: dock && featured ? 3 : 0,
          shadowColor: t.colors.foreground,
          shadowOpacity: dock && featured ? 0.16 : 0,
          shadowRadius: dock && featured ? 8 : 0,
          shadowOffset: { width: 0, height: dock && featured ? 3 : 0 },
        }}>
          {glyph}
        </View>
        <NKText variant="caption" numberOfLines={1} style={{
          fontSize: dock && !featured ? 10 : 12,
          color: featured && featuredTone === "accent"
            ? t.colors.foreground
            : selected ? t.colors.onSecondary : t.colors.muted,
          fontWeight: featured && featuredTone === "accent" ? "700" : undefined,
          textAlign: "center",
        }}>{item.label}</NKText>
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
