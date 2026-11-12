import React, { useMemo, useState } from "react";
import { FlatList, Modal, Pressable, View, type ListRenderItemInfo } from "react-native";
import { Button } from "../buttons/button";
import { TextField } from "../inputs/inputs";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText, Surface } from "../layouts/surface";
import { filterChoices } from "../../utils/form-utils";

export type CommandItem = {
  id: string; label: string; description?: string; shortcut?: string;
  disabled?: boolean; onRun: () => void | Promise<void>;
};
/** Controlled command menu. Host owns shortcut/deep-link activation and permissions. */
export function CommandPalette({ visible, onClose, commands, title = "Quick actions" }: {
  visible: boolean; onClose: () => void; commands: readonly CommandItem[]; title?: string;
}) {
  const t = useNativeKitTheme();
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const filtered = useMemo(() => filterChoices(commands, query), [commands, query]);
  const run = async (item: CommandItem) => {
    if (busyId || item.disabled) return;
    setBusyId(item.id); setError(null);
    try {
      await item.onRun();
      onClose();
      setQuery("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Action failed. Please try again.");
    } finally { setBusyId(null); }
  };
  return <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
    <View style={{ flex: 1, justifyContent: "center", padding: 20, backgroundColor: t.colors.overlay }}>
      <Surface level="floating" style={{ maxHeight: "80%", gap: t.spacing.md }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <NKText variant="heading" style={{ flex: 1 }}>{title}</NKText>
          <Pressable accessibilityRole="button" accessibilityLabel="Close command palette"
            onPress={onClose} hitSlop={12}><NKText>×</NKText></Pressable>
        </View>
        <TextField label="Search actions" autoFocus value={query} onChangeText={setQuery}
          placeholder="Find an action…" />
        {error ? <NKText variant="caption" tone="danger" accessibilityRole="alert">{error}</NKText> : null}
        <FlatList<CommandItem> data={filtered} keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="always" ListEmptyComponent={<NKText tone="muted">No matching actions</NKText>}
          renderItem={({ item }: ListRenderItemInfo<CommandItem>) => <Pressable accessibilityRole="button"
            accessibilityLabel={item.label} disabled={item.disabled || !!busyId}
            onPress={() => { void run(item); }}
            style={{ minHeight: 54, paddingVertical: t.spacing.sm, flexDirection: "row",
              alignItems: "center", borderBottomWidth: 1, borderColor: t.colors.border,
              opacity: item.disabled ? 0.5 : 1 }}>
            <View style={{ flex: 1 }}>
              <NKText variant="label">{item.label}</NKText>
              {item.description ? <NKText variant="caption" tone="muted">{item.description}</NKText> : null}
            </View>
            {busyId === item.id ? <NKText tone="muted">Working…</NKText>
              : item.shortcut ? <NKText variant="caption" tone="muted">{item.shortcut}</NKText> : null}
          </Pressable>} />
      </Surface>
    </View>
  </Modal>;
}
/** Inline anchored popover: parent must not clip overflow; use Dialog on constrained screens. */
export function Popover({ trigger, children, open, onOpenChange, align = "left" }: {
  trigger: React.ReactNode; children: React.ReactNode; open: boolean;
  onOpenChange: (open: boolean) => void; align?: "left" | "right";
}) {
  const t = useNativeKitTheme();
  return <View style={{ position: "relative", alignSelf: "flex-start" }}>
    <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }}
      onPress={() => onOpenChange(!open)}>{trigger}</Pressable>
    {open ? <View style={{
      position: "absolute", top: "100%", zIndex: 10,
      ...(align === "left" ? { left: 0 } : { right: 0 }), minWidth: 200,
    }}>
      <Surface level="floating" style={{ marginTop: t.spacing.xs, gap: t.spacing.sm }}>
        {children}
        <Pressable accessibilityRole="button" onPress={() => onOpenChange(false)}>
          <NKText variant="caption" tone="muted">Close</NKText>
        </Pressable>
      </Surface>
    </View> : null}
  </View>;
}
export function Tooltip({ children, content }: { children: React.ReactNode; content: string }) {
  const t = useNativeKitTheme();
  const [show, setShow] = useState(false);
  return <View style={{ alignSelf: "flex-start", position: "relative" }}>
    <Pressable onLongPress={() => setShow(true)} onPressOut={() => setShow(false)}
      accessibilityRole="button" accessibilityHint={content}>{children}</Pressable>
    {show ? <View accessible accessibilityRole="text" style={{
      position: "absolute", bottom: "100%", left: 0, minWidth: 140, padding: t.spacing.sm,
      borderRadius: t.radius.sm, backgroundColor: t.colors.foreground, zIndex: 12 }}>
      <NKText variant="caption" style={{ color: t.colors.canvas }}>{content}</NKText>
    </View> : null}
  </View>;
}
