import React from "react";
import { FlatList, Pressable, View, type ListRenderItemInfo } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText, Surface } from "../layouts/surface";
import { Button } from "../buttons/button";

export type NotificationItem = {
  id: string; title: string; message: string; timestamp?: string;
  read: boolean; tone?: "info" | "success" | "warning" | "danger";
};
export function NotificationCenter({ notifications, onOpen, onMarkRead, emptyText = "You're all caught up", inline = false }: {
  notifications: readonly NotificationItem[]; onOpen: (id: string) => void;
  onMarkRead?: (id: string) => void; emptyText?: string;
  /** Inline a small list within a parent vertical ScrollView. */
  inline?: boolean;
}) {
  const t = useNativeKitTheme();
  const renderNotification = (item: NotificationItem) => <Pressable accessibilityRole="button"
      accessibilityLabel={item.title + (item.read ? ", read" : ", unread")}
      onPress={() => onOpen(item.id)}
      style={{ paddingVertical: t.spacing.md, borderBottomWidth: 1,
        borderBottomColor: t.colors.border, flexDirection: "row", gap: t.spacing.sm }}>
      <View style={{ width: 8, height: 8, marginTop: 7, borderRadius: 4,
        backgroundColor: item.read ? t.colors.border : t.colors[item.tone ?? "info"] }} />
      <View style={{ flex: 1, gap: 4 }}>
        <NKText variant="label">{item.title}</NKText>
        <NKText variant="caption" tone="muted">{item.message}</NKText>
        {item.timestamp ? <NKText variant="caption" tone="muted">{item.timestamp}</NKText> : null}
      </View>
      {!item.read && onMarkRead ? <Pressable accessibilityRole="button"
        accessibilityLabel={"Mark " + item.title + " as read"} onPress={() => onMarkRead(item.id)}>
        <NKText variant="caption" style={{ color: t.colors.primary }}>Mark read</NKText>
      </Pressable> : null}
    </Pressable>;
  return inline ? <View>
    {notifications.length ? notifications.map(item =>
      <React.Fragment key={item.id}>{renderNotification(item)}</React.Fragment>
    ) : <Surface level="inset"><NKText tone="muted">{emptyText}</NKText></Surface>}
  </View> : <FlatList<NotificationItem> data={[...notifications]} keyExtractor={(item) => item.id}
    ListEmptyComponent={<Surface level="inset"><NKText tone="muted">{emptyText}</NKText></Surface>}
    renderItem={({item}: ListRenderItemInfo<NotificationItem>) => renderNotification(item)} />;
}
export function Banner({ tone = "info", title, message, actionLabel, onAction, onDismiss }: {
  tone?: "info" | "success" | "warning" | "danger"; title: string; message: string;
  actionLabel?: string; onAction?: () => void; onDismiss?: () => void;
}) {
  const t = useNativeKitTheme();
  return <Surface level="inset" accessibilityLiveRegion={tone === "danger" ? "assertive" : "polite"}
    style={{ borderLeftWidth: 4, borderLeftColor: t.colors[tone], gap: t.spacing.sm }}>
    <View style={{ flexDirection: "row", alignItems: "center", gap: t.spacing.sm }}>
      <NKText variant="label" style={{ flex: 1 }}>{title}</NKText>
      {onDismiss ? <Pressable accessibilityRole="button" accessibilityLabel="Dismiss banner"
        onPress={onDismiss}><NKText>×</NKText></Pressable> : null}
    </View>
    <NKText>{message}</NKText>
    {actionLabel && onAction ? <Button variant="outline" size="sm" onPress={onAction}>{actionLabel}</Button> : null}
  </Surface>;
}
export function Snackbar({ message, actionLabel, onAction, onDismiss }: {
  message: string; actionLabel?: string; onAction?: () => void; onDismiss: () => void;
}) {
  const t = useNativeKitTheme();
  return <Surface level="floating" style={{ flexDirection: "row", gap: t.spacing.md, alignItems: "center" }}>
    <NKText style={{ flex: 1 }}>{message}</NKText>
    {actionLabel && onAction ? <Button variant="ghost" size="sm" onPress={onAction}>{actionLabel}</Button> : null}
    <Pressable accessibilityRole="button" accessibilityLabel="Dismiss message" onPress={onDismiss}>
      <NKText tone="muted">×</NKText>
    </Pressable>
  </Surface>;
}
