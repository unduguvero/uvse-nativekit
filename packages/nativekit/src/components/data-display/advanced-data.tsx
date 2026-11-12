import React, { useMemo, useState } from "react";
import {
  FlatList, Pressable, ScrollView, View, type ListRenderItemInfo,
} from "react-native";
import { Button } from "../buttons/button";
import { TextField } from "../inputs/inputs";
import { useAdaptiveLayout } from "../layouts/layout";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText, Surface } from "../layouts/surface";
import { filterTableRows, paginateRows, sortTableRows, type SortSpec } from "../../utils/table-model";

export type TableColumn<T extends object> = {
  key: keyof T & string;
  label: string;
  width?: number;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
  sortable?: boolean;
};
export interface VirtualizedTableProps<T extends object> {
  rows: readonly T[];
  columns: readonly TableColumn<T>[];
  keyExtractor: (row: T) => string;
  pageSize?: number;
  selectedKeys?: readonly string[];
  onSelectionChange?: (keys: string[]) => void;
  onRowPress?: (row: T) => void;
  searchableText?: (row: T) => string;
  emptyMessage?: string;
  loading?: boolean;
  /** For small, paginated previews embedded within a parent vertical ScrollView. */
  inline?: boolean;
}
/** Local pagination + FlatList virtualization. For remote data pass already-filtered rows and paginate on server. */
export function VirtualizedDataTable<T extends object>({
  rows, columns, keyExtractor, pageSize = 25, selectedKeys, onSelectionChange,
  onRowPress, searchableText, emptyMessage = "No matching records", loading = false, inline = false,
}: VirtualizedTableProps<T>) {
  const t = useNativeKitTheme();
  const [sort, setSort] = useState<SortSpec<T>>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const width = columns.reduce((total, column) => total + (column.width ?? 160), selectedKeys ? 54 : 0);
  const view = useMemo(() => {
    const filtered = searchableText ? filterTableRows(rows, query, searchableText) : [...rows];
    return paginateRows(sortTableRows(filtered, sort), page, pageSize);
  }, [rows, query, searchableText, sort, page, pageSize]);
  const toggle = (key: string) => {
    if (!selectedKeys || !onSelectionChange) return;
    onSelectionChange(selectedKeys.includes(key)
      ? selectedKeys.filter((value) => value !== key) : [...selectedKeys, key]);
  };
  const renderRow = ({ item, index }: { item: T; index: number }) => {
    const rowKey = keyExtractor(item);
    const selected = selectedKeys?.includes(rowKey);
    return <Pressable accessibilityRole="button" accessibilityLabel={"Row " + (index + 1)}
      onPress={() => onRowPress ? onRowPress(item) : toggle(rowKey)}
      style={{ minHeight: 52, flexDirection: "row", alignItems: "center",
        borderTopWidth: 1, borderColor: t.colors.border,
        backgroundColor: selected ? t.colors.inset : t.colors.surface }}>
      {selectedKeys ? <Pressable accessibilityRole="checkbox" accessibilityLabel={"Select row " + rowKey}
        accessibilityState={{ checked: !!selected }} onPress={() => toggle(rowKey)}
        style={{ width: 54, alignItems: "center", justifyContent: "center", minHeight: 48 }}>
        <NKText>{selected ? "☑" : "□"}</NKText>
      </Pressable> : null}
      {columns.map((column) => <View key={column.key} style={{ width: column.width ?? 160,
        paddingHorizontal: t.spacing.md }}>
        {column.render ? column.render(item[column.key], item)
          : <NKText variant="caption" numberOfLines={2}>{String(item[column.key] ?? "")}</NKText>}
      </View>)}
    </Pressable>;
  };
  return <View style={{ gap: t.spacing.md }}>
    {searchableText ? <TextField label="Search table" value={query} onChangeText={(text) => {
      setQuery(text); setPage(1);
    }} placeholder="Filter results…" /> : null}
    <ScrollView horizontal accessibilityLabel="Scrollable data table">
      <View style={{ width: Math.max(320, width), borderWidth: 1,
        borderColor: t.colors.border, borderRadius: t.radius.md, overflow: "hidden" }}>
        <View style={{ flexDirection: "row", minHeight: 48, backgroundColor: t.colors.inset,
          alignItems: "center" }}>
          {selectedKeys ? <View style={{ width: 54 }} /> : null}
          {columns.map((column) => <Pressable key={column.key} accessibilityRole="button"
            accessibilityLabel={"Sort by " + column.label} disabled={!column.sortable}
            onPress={() => { setSort((current) => ({
              key: column.key, direction: current?.key === column.key &&
                current.direction === "asc" ? "desc" : "asc",
            })); setPage(1); }}
            style={{ width: column.width ?? 160, paddingHorizontal: t.spacing.md }}>
            <NKText variant="label">{column.label}{sort?.key === column.key
              ? (sort.direction === "asc" ? " ↑" : " ↓") : ""}</NKText>
          </Pressable>)}
        </View>
        {inline ? <View>
          {view.rows.length ? view.rows.map((item, index) =>
            <React.Fragment key={keyExtractor(item)}>{renderRow({item,index})}</React.Fragment>
          ) : <View style={{ padding: 20 }}><NKText tone="muted">
            {loading ? "Loading…" : emptyMessage}
          </NKText></View>}
        </View> : <FlatList data={view.rows} keyExtractor={keyExtractor}
          renderItem={renderRow} initialNumToRender={10} maxToRenderPerBatch={15}
          windowSize={7} nestedScrollEnabled
          ListEmptyComponent={<View style={{ padding: 20 }}><NKText tone="muted">
            {loading ? "Loading…" : emptyMessage}
          </NKText></View>} />}
      </View>
    </ScrollView>
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
      <NKText tone="muted" variant="caption">
        {view.total} records · Page {view.page} of {view.pages}
      </NKText>
      <View style={{ flexDirection: "row", gap: 8 }}>
        <Button variant="outline" size="sm" disabled={view.page === 1}
          onPress={() => setPage(view.page - 1)}>Previous</Button>
        <Button variant="outline" size="sm" disabled={view.page === view.pages}
          onPress={() => setPage(view.page + 1)}>Next</Button>
      </View>
    </View>
  </View>;
}
export function MasterDetail<T>({
  items, selected, onSelect, renderListItem, renderDetail, listTitle = "Items", inline = false,
}: {
  items: readonly T[]; selected: T | null; onSelect: (item: T | null) => void;
  renderListItem: (item: T, index: number) => React.ReactNode;
  renderDetail: (item: T) => React.ReactNode;
  listTitle?: string;
  /** For short showcase lists contained within an outer ScrollView. */
  inline?: boolean;
}) {
  const t = useNativeKitTheme();
  const { size } = useAdaptiveLayout();
  const expanded = size === "expanded";
  const list = <View style={{ flex: expanded ? 0.35 : 1, gap: t.spacing.md,
    minWidth: expanded ? 260 : undefined }}>
    <NKText variant="heading">{listTitle}</NKText>
    {inline ? <View>{items.map((item,index) => <Pressable key={index}
      onPress={() => onSelect(item)} accessibilityRole="button"
      style={{ paddingVertical: t.spacing.sm }}>{renderListItem(item,index)}</Pressable>)}</View>
    : <FlatList<T> data={[...items]} keyExtractor={(_, index) => String(index)}
      renderItem={({ item, index }: ListRenderItemInfo<T>) => <Pressable onPress={() => onSelect(item)}
        accessibilityRole="button" style={{ paddingVertical: t.spacing.sm }}>
        {renderListItem(item, index)}
      </Pressable>} />}
  </View>;
  if (!expanded && selected) return <View style={{ flex: 1, gap: t.spacing.md }}>
    <Button variant="ghost" onPress={() => onSelect(null)}>‹ Back to {listTitle}</Button>
    {renderDetail(selected)}
  </View>;
  return <View style={{ flex: 1, flexDirection: expanded ? "row" : "column", gap: t.spacing.md }}>
    {list}
    {expanded ? <Surface level="surface" style={{ flex: 0.65 }}>
      {selected ? renderDetail(selected) : <NKText tone="muted">Select an item to view details</NKText>}
    </Surface> : null}
  </View>;
}
export function Timeline({ events }: {
  events: readonly { id: string; title: string; description?: string; date?: string; status?: "complete" | "active" | "pending" | "failed" }[];
}) {
  const t = useNativeKitTheme();
  return <View style={{ gap: 3 }}>
    {events.map((event, index) => <View key={event.id} style={{ flexDirection: "row", gap: 12 }}>
      <View style={{ alignItems: "center", width: 26 }}>
        <View style={{ width: 14, height: 14, borderRadius: 7,
          backgroundColor: event.status === "failed" ? t.colors.danger
            : event.status === "complete" ? t.colors.success
              : event.status === "active" ? t.colors.info : t.colors.borderStrong }} />
        {index < events.length - 1 ? <View style={{ flex: 1, width: 1,
          minHeight: 35, backgroundColor: t.colors.border }} /> : null}
      </View>
      <View style={{ flex: 1, paddingBottom: t.spacing.md, gap: 3 }}>
        <NKText variant="label">{event.title}</NKText>
        {event.description ? <NKText tone="muted" variant="caption">{event.description}</NKText> : null}
        {event.date ? <NKText tone="muted" variant="caption">{event.date}</NKText> : null}
      </View>
    </View>)}
  </View>;
}
