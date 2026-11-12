import React from "react";
import { Linking, Pressable, View } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { isAllowedExternalUrl } from "../../utils/link-policy";
import { NKText } from "../layouts/surface";

export interface LinkProps {
  label: string; onPress: () => void; disabled?: boolean; accessibilityHint?: string;
  external?: boolean;
}
export function Link({ label, onPress, disabled, accessibilityHint, external }: LinkProps) {
  const t = useNativeKitTheme();
  return <Pressable accessibilityRole="link" accessibilityLabel={label}
    accessibilityHint={accessibilityHint ?? (external ? "Opens external content" : undefined)}
    accessibilityState={{ disabled }} disabled={disabled}
    onPress={onPress} style={{ alignSelf: "flex-start", minHeight: 44,
      justifyContent: "center", opacity: disabled ? 0.5 : 1 }}>
    <NKText style={{ color: t.colors.primary, textDecorationLine: "underline" }}>
      {label}{external ? " ↗" : ""}
    </NKText>
  </Pressable>;
}
/** Optional default browser opener. Never opens non-http(s) URIs. */
export function ExternalLink({ label, url, onError, onOpen }: {
  label: string; url: string; onError?: (error: Error) => void;
  onOpen?: (url: string) => Promise<void> | void;
}) {
  return <Link label={label} external disabled={!isAllowedExternalUrl(url)}
    onPress={() => {
      if (!isAllowedExternalUrl(url)) return;
      Promise.resolve().then(() => onOpen ? onOpen(url) : Linking.openURL(url))
        .catch((cause: unknown) => onError?.(cause instanceof Error ? cause : new Error("Unable to open link")));
    }} />;
}
/** Internal destinations are intentionally handled by the consuming router. */
export function DeepLink({ label, destination, onNavigate }: {
  label: string; destination: string; onNavigate: (destination: string) => void;
}) {
  return <Link label={label} onPress={() => onNavigate(destination)} />;
}
export function CopyableLink({ label, value, onCopy }: {
  label: string; value: string; onCopy: (value: string) => Promise<void> | void;
}) {
  const t = useNativeKitTheme();
  return <View style={{ flexDirection: "row", alignItems: "center", gap: t.spacing.sm }}>
    <View style={{ flex: 1 }}><NKText variant="caption" tone="muted" numberOfLines={2}>
      {label}: {value}
    </NKText></View>
    <Link label="Copy" onPress={() => { void onCopy(value); }} />
  </View>;
}
/** LinkPreview is metadata-only. Never fetches or executes remote content. */
export function LinkPreview({ title, description, url, onOpen }: {
  title: string; description?: string; url: string; onOpen: (url: string) => void;
}) {
  const t = useNativeKitTheme();
  return <View style={{ borderWidth: 1, borderColor: t.colors.border,
    backgroundColor: t.colors.surface, padding: t.spacing.md,
    borderRadius: t.radius.md, gap: t.spacing.xs }}>
    <NKText variant="label">{title}</NKText>
    {description ? <NKText variant="caption" tone="muted">{description}</NKText> : null}
    <Link label="Open link" disabled={!isAllowedExternalUrl(url)}
      onPress={() => { if (isAllowedExternalUrl(url)) onOpen(url); }} />
  </View>;
}
