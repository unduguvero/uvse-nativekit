import React, { useState } from "react";
import { Box as View } from "@uvse/nativekit/ui/box";
import { Button, Card, NKText, ProgressBar, StatusBadge, useNativeKitTheme } from "@uvse/nativekit";
import type { FileDescriptor } from "./model";
import { formatFileSize } from "./model";

export type DownloadState = "idle" | "downloading" | "saving" | "completed" | "failed" | "cancelled";
export function DownloadProgress({ name, state, progress, error, onRetry,
  onCancel }: {
  name: string; state: DownloadState; progress: number;
  error?: string; onRetry?: () => void; onCancel?: () => void;
}) {
  const t = useNativeKitTheme();
  return <Card level="surface"><View className="gap-3" style={{ gap: t.spacing.sm }}>
    <NKText variant="label">{name}</NKText>
    <StatusBadge label={state} tone={state === "completed" ? "success"
      : state === "failed" ? "danger" : "info"} />
    {state === "downloading" || state === "saving" ? <ProgressBar
      value={progress} max={1} showValue label="Download progress" /> : null}
    {error ? <NKText tone="danger" accessibilityRole="alert">{error}</NKText> : null}
    {state === "failed" && onRetry ? <Button size="sm" onPress={onRetry}>Retry download</Button> : null}
    {(state === "downloading" || state === "saving") && onCancel
      ? <Button variant="outline" size="sm" onPress={onCancel}>Cancel download</Button> : null}
  </View></Card>;
}
export function DownloadButton({ label = "Download", onDownload, disabled }: {
  label?: string; onDownload: () => Promise<void>; disabled?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const start = async () => {
    if (busy || disabled) return;
    setBusy(true); setError(null);
    try { await onDownload(); } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Download failed");
    } finally { setBusy(false); }
  };
  return <View style={{ alignSelf: "flex-start", gap: 6 }}>
    <Button disabled={disabled} loading={busy} onPress={() => { void start(); }}>{label}</Button>
    {error ? <NKText tone="danger" variant="caption" accessibilityRole="alert">{error}</NKText> : null}
  </View>;
}
export function FileAttachmentCard({ file, onOpen, onDownload }: {
  file: FileDescriptor; onOpen?: (file: FileDescriptor) => void;
  onDownload?: (file: FileDescriptor) => void | Promise<void>;
}) {
  const t = useNativeKitTheme();
  return <Card level="raised"><View className="gap-3" style={{ gap: t.spacing.sm }}>
    <NKText variant="label">{file.name}</NKText>
    <NKText variant="caption" tone="muted">
      {file.mimeType ?? "File"} · {formatFileSize(file.sizeBytes)}
    </NKText>
    <View className="flex-row" style={{ flexDirection: "row", gap: t.spacing.sm, flexWrap: "wrap" }}>
      {onOpen ? <Button size="sm" variant="outline" onPress={() => onOpen(file)}>Open</Button> : null}
      {onDownload ? <DownloadButton onDownload={async () => { await onDownload(file); }} /> : null}
    </View>
  </View></Card>;
}
export function FileActionMenu({ file, onOpen, onDownload, onRemove, onShare }: {
  file: FileDescriptor; onOpen?: (file: FileDescriptor) => void;
  onDownload?: (file: FileDescriptor) => Promise<void>;
  onShare?: (file: FileDescriptor) => Promise<void>;
  onRemove?: (file: FileDescriptor) => void;
}) {
  const t = useNativeKitTheme();
  return <View className="gap-3" style={{ gap: t.spacing.sm }}>
    <NKText variant="label">{file.name}</NKText>
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: t.spacing.sm }}>
      {onOpen ? <Button size="sm" variant="outline" onPress={() => onOpen(file)}>Open</Button> : null}
      {onDownload ? <DownloadButton onDownload={() => onDownload(file)} /> : null}
      {onShare ? <DownloadButton label="Share" onDownload={() => onShare(file)} /> : null}
      {onRemove ? <Button size="sm" variant="destructive" onPress={() => onRemove(file)}>Remove</Button> : null}
    </View>
  </View>;
}
