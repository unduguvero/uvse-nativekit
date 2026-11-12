import React, { useMemo, useState } from "react";
import { FlatList, Pressable } from "react-native";
import { Box as View } from "@uvse/nativekit/ui/box";
import { Checkbox, CheckboxIndicator, CheckboxLabel } from "@uvse/nativekit/ui/checkbox";
import { NKText, TextField, useNativeKitTheme } from "@uvse/nativekit";
import {
  flattenVisibleTree, toggleTreeSelection, treeCheckState, validateTree,
  type TreeNode, type TreeRow,
} from "./model";

export interface TreeMultiSelectProps {
  label: string;
  nodes: readonly TreeNode[];
  selectedIds: readonly string[];
  onSelectionChange: (selectedIds: string[]) => void;
  expandedIds: readonly string[];
  onExpandedChange: (expandedIds: string[]) => void;
  maxSelected?: number;
  searchable?: boolean;
  disabled?: boolean;
  emptyMessage?: string;
  height?: number;
  /** Render a small hierarchy inline within a parent vertical ScrollView. */
  inline?: boolean;
}
export function TreeMultiSelect({
  label, nodes, selectedIds, onSelectionChange, expandedIds, onExpandedChange,
  maxSelected, searchable = true, disabled = false, emptyMessage = "No matching items",
  height = 360, inline = false,
}: TreeMultiSelectProps) {
  const t = useNativeKitTheme();
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const problems = useMemo(() => validateTree(nodes), [nodes]);
  const rows = useMemo(() => problems.length ? []
    : flattenVisibleTree(nodes, expandedIds, query), [nodes, expandedIds, query, problems.length]);
  const toggle = (id: string) => {
    if (disabled) return;
    const next = toggleTreeSelection(nodes, selectedIds, id, maxSelected);
    if (next.error) {
      setError(next.error === "limit_exceeded" ? "Selection limit reached."
        : next.error === "disabled" ? "This item is not selectable."
          : "The selected item no longer exists.");
      return;
    }
    setError(null);
    onSelectionChange(next.selectedIds);
  };
  const expand = (id: string) => onExpandedChange(expandedIds.includes(id)
    ? expandedIds.filter((value) => value !== id) : [...expandedIds, id]);
  const renderRow = ({ item }: { item: TreeRow }) => {
    const { node, level, hasChildren, expanded } = item;
    const state = treeCheckState(node, selectedIds);
    return <View className="flex-row items-center" style={{
      flexDirection: "row", alignItems: "center", gap: t.spacing.sm,
      paddingLeft: Math.min(96, level * 16) + t.spacing.sm, paddingRight: t.spacing.md,
      borderBottomWidth: 1, borderBottomColor: t.colors.border, backgroundColor: t.colors.surface,
      minHeight: 54, opacity: disabled || node.disabled ? 0.50 : 1,
    }}>
      {hasChildren ? <Pressable accessibilityRole="button"
        accessibilityLabel={(expanded ? "Collapse " : "Expand ") + node.label}
        accessibilityState={{ expanded }} disabled={disabled}
        onPress={() => expand(node.id)}
        style={{ width: 42, height: 48, alignItems: "center", justifyContent: "center" }}>
        <NKText variant="label" style={{ color: t.colors.primary }}>{expanded ? "−" : "+"}</NKText>
      </Pressable> : <View style={{ width: 42 }} />}
      <Checkbox value={node.id} isChecked={state !== "unchecked"}
        isDisabled={disabled || !!node.disabled}
        onChange={() => toggle(node.id)}
        accessibilityLabel={node.label}
        accessibilityHint={hasChildren ? "Selects or clears the accessible subtree" : undefined}
        accessibilityState={{ checked: state === "mixed" ? "mixed" : state === "checked",
          disabled: disabled || !!node.disabled }}
        className="min-h-12 flex-1 flex-row items-center gap-3">
        <CheckboxIndicator className="h-[22px] w-[22px] rounded-md border-2 border-input">
          {state !== "unchecked" ? <NKText variant="caption"
            style={{ color: state === "checked" ? t.colors.onPrimary : t.colors.primary }}>
            {state === "mixed" ? "−" : "✓"}
          </NKText> : null}
        </CheckboxIndicator>
        <View className="flex-1 gap-0.5">
          <CheckboxLabel className="text-foreground text-sm font-medium">{node.label}</CheckboxLabel>
          {node.description ? <NKText variant="caption" tone="muted" numberOfLines={2}>
            {node.description}
          </NKText> : null}
        </View>
      </Checkbox>
    </View>;
  };
  return <View className="gap-3" style={{ gap: t.spacing.sm }}>
    <NKText variant="label">{label}</NKText>
    {searchable ? <TextField label={"Search " + label} value={query} onChangeText={setQuery}
      editable={!disabled} placeholder="Find a category or group…" /> : null}
    {problems.length ? <NKText tone="danger" accessibilityRole="alert">
      Invalid selection tree: {problems[0]}
    </NKText> : error ? <NKText tone="danger" accessibilityRole="alert">{error}</NKText> : null}
    <View className="overflow-hidden rounded-xl border border-border bg-card" style={{ height: inline ? undefined : height, borderColor: t.colors.border, borderWidth: 1,
      borderRadius: t.radius.lg, overflow: "hidden", backgroundColor: t.colors.surface }}>
      {inline ? <View>
        {rows.length ? rows.map(item => <React.Fragment key={item.node.id}>
          {renderRow({item})}
        </React.Fragment>) : <View style={{ padding: t.spacing.md }}>
          <NKText tone="muted">{emptyMessage}</NKText>
        </View>}
      </View> : <FlatList<TreeRow> data={rows} keyExtractor={(item) => item.node.id}
        renderItem={renderRow} keyboardShouldPersistTaps="handled"
        initialNumToRender={12} maxToRenderPerBatch={20} windowSize={7}
        nestedScrollEnabled
        ListEmptyComponent={<View style={{ padding: t.spacing.md }}>
          <NKText tone="muted">{emptyMessage}</NKText>
        </View>} />}
    </View>
    <NKText variant="caption" tone="muted">
      {selectedIds.length} selected nodes, including automatically selected ancestors
    </NKText>
  </View>;
}

export function TreeSingleSelect({
  label, nodes, value, onChange, expandedIds, onExpandedChange, searchable = true, inline = false,
}: {
  label: string; nodes: readonly TreeNode[]; value: string | null;
  onChange: (id: string | null) => void; expandedIds: readonly string[];
  onExpandedChange: (ids: string[]) => void; searchable?: boolean; inline?: boolean;
}) {
  const t = useNativeKitTheme();
  const [query, setQuery] = useState("");
  const rows = useMemo(() => flattenVisibleTree(nodes, expandedIds, query),
    [nodes, expandedIds, query]);
  const renderRow = ({ item }: { item: TreeRow }) => <View style={{
        flexDirection: "row", alignItems: "center",
        paddingLeft: item.level * 16, minHeight: 52,
      }}>
        {item.hasChildren ? <Pressable accessibilityRole="button"
          accessibilityState={{ expanded: item.expanded }}
          accessibilityLabel={(item.expanded ? "Collapse " : "Expand ") + item.node.label}
          onPress={() => onExpandedChange(item.expanded
            ? expandedIds.filter((id) => id !== item.node.id) : [...expandedIds, item.node.id])}
          style={{ padding: 14 }}>
          <NKText>{item.expanded ? "−" : "+"}</NKText>
        </Pressable> : <View style={{ width: 46 }} />}
        <Pressable accessibilityRole="radio" accessibilityLabel={item.node.label}
          accessibilityState={{ selected: value === item.node.id, disabled: item.node.disabled }}
          disabled={item.node.disabled} onPress={() => onChange(item.node.id)}
          style={{ flex: 1, minHeight: 48, justifyContent: "center" }}>
          <NKText style={{ color: value === item.node.id ? t.colors.primary : t.colors.foreground }}>
            {value === item.node.id ? "◉ " : "○ "}{item.node.label}
          </NKText>
        </Pressable>
      </View>;
  return <View style={{ gap: t.spacing.sm }}>
    <NKText variant="label">{label}</NKText>
    {searchable ? <TextField label={"Search " + label}
      value={query} onChangeText={setQuery} /> : null}
    {inline ? <View>{rows.map(item =>
      <React.Fragment key={item.node.id}>{renderRow({item})}</React.Fragment>
    )}</View> : <FlatList<TreeRow> style={{ maxHeight: 360 }} nestedScrollEnabled
      data={rows} keyExtractor={(item) => item.node.id} renderItem={renderRow} />}
  </View>;
}
