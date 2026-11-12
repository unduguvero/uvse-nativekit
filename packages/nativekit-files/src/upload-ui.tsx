import React from "react";
import { Image } from "react-native";
import { Box as View } from "@uvse/nativekit/ui/box";
import { Button, Card, NKText, ProgressBar, StatusBadge, useNativeKitTheme } from "@uvse/nativekit";
import { formatFileSize, type FileDescriptor, type UploadItem } from "./model";

export function FilePreview({ file, onOpen, onRemove }: {
  file: FileDescriptor; onOpen?: (file: FileDescriptor) => void; onRemove?: (id: string) => void;
}) {
  const t = useNativeKitTheme();
  const source = file.thumbnailUri ?? (file.kind === "image" ? file.uri : undefined);
  return <Card level="surface"><View className="gap-3" style={{ flexDirection: "row",
    gap: t.spacing.md, alignItems: "center" }}>
    {source ? <Image source={{ uri: source }}
      accessibilityLabel={"Preview: " + file.name}
      style={{ width: 60, height: 60, backgroundColor: t.colors.inset,
        borderRadius: t.radius.md }} />
      : <View style={{ width: 60, height: 60, backgroundColor: t.colors.inset,
        borderRadius: t.radius.md, justifyContent: "center", alignItems: "center" }}>
        <NKText variant="label">FILE</NKText>
      </View>}
    <View style={{ flex: 1, gap: 4 }}>
      <NKText variant="label" numberOfLines={2}>{file.name}</NKText>
      <NKText variant="caption" tone="muted">{formatFileSize(file.sizeBytes)}</NKText>
    </View>
    {onOpen ? <Button size="sm" variant="ghost" onPress={() => onOpen(file)}>Open</Button> : null}
    {onRemove ? <Button size="sm" variant="outline" onPress={() => onRemove(file.id)}>Remove</Button> : null}
  </View></Card>;
}
export function DocumentUploader({ title = "Documents", files, onPick, onRemove,
  disabled, error }: {
  title?: string; files: readonly FileDescriptor[];
  onPick: () => void | Promise<void>; onRemove?: (id: string) => void;
  disabled?: boolean; error?: string;
}) {
  const t = useNativeKitTheme();
  return <View className="gap-4" style={{ gap: t.spacing.md }}>
    <NKText variant="heading">{title}</NKText>
    <Button variant="outline" disabled={disabled}
      onPress={() => { void onPick(); }}>Choose documents</Button>
    {error ? <NKText tone="danger" accessibilityRole="alert">{error}</NKText> : null}
    {!files.length ? <NKText tone="muted">No documents selected</NKText>
      : files.map((file) => <FilePreview key={file.id} file={file} onRemove={onRemove} />)}
  </View>;
}
export function ImageUploader({ title = "Image", image, onPick, onRemove, disabled,
  error }: {
  title?: string; image: FileDescriptor | null;
  onPick: () => void | Promise<void>; onRemove?: () => void;
  disabled?: boolean; error?: string;
}) {
  const t = useNativeKitTheme();
  return <View style={{ gap: t.spacing.md }}>
    <NKText variant="heading">{title}</NKText>
    {image ? <FilePreview file={image}
      onRemove={onRemove ? () => onRemove() : undefined} />
      : <View style={{ minHeight: 120, borderStyle: "dashed", borderWidth: 1,
        borderColor: t.colors.borderStrong, borderRadius: t.radius.lg,
        backgroundColor: t.colors.inset, justifyContent: "center", alignItems: "center" }}>
        <NKText tone="muted">No image selected</NKText>
      </View>}
    <Button disabled={disabled} onPress={() => { void onPick(); }}>
      {image ? "Replace image" : "Choose image"}
    </Button>
    {error ? <NKText tone="danger" accessibilityRole="alert">{error}</NKText> : null}
  </View>;
}
export function AvatarUploader(props: React.ComponentProps<typeof ImageUploader>) {
  return <ImageUploader {...props} title={props.title ?? "Profile photo"} />;
}
export function UploadProgressCard({ item, onRetry, onCancel, onRemove }: {
  item: UploadItem; onRetry?: (id: string) => void; onCancel?: (id: string) => void;
  onRemove?: (id: string) => void;
}) {
  const t = useNativeKitTheme();
  const tone = item.state === "completed" ? "success" : item.state === "failed" ? "danger"
    : item.state === "processing" ? "warning" : "info";
  return <Card level="surface"><View style={{ gap: t.spacing.sm }}>
    <View className="flex-row" style={{ flexDirection: "row", gap: t.spacing.sm, alignItems: "center" }}>
      <View style={{ flex: 1 }}>
        <NKText variant="label" numberOfLines={2}>{item.name}</NKText>
        <NKText variant="caption" tone="muted">{formatFileSize(item.sizeBytes)}</NKText>
      </View>
      <StatusBadge tone={tone} label={item.state.replaceAll("_", " ")} />
    </View>
    {item.state === "uploading" || item.state === "processing" ?
      <ProgressBar value={item.progress} max={1} label="Transfer progress" showValue /> : null}
    {item.error ? <NKText variant="caption" tone="danger">{item.error}</NKText> : null}
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: t.spacing.sm }}>
      {item.state === "failed" && onRetry ? <Button size="sm"
        onPress={() => onRetry(item.id)}>Retry</Button> : null}
      {item.state === "uploading" && onCancel ? <Button size="sm" variant="outline"
        onPress={() => onCancel(item.id)}>Cancel</Button> : null}
      {item.state !== "uploading" && onRemove ? <Button size="sm" variant="ghost"
        onPress={() => onRemove(item.id)}>Remove</Button> : null}
    </View>
  </View></Card>;
}
export function UploadQueue({ items, onRetry, onCancel, onRemove }: {
  items: readonly UploadItem[]; onRetry?: (id: string) => void; onCancel?: (id: string) => void;
  onRemove?: (id: string) => void;
}) {
  const t = useNativeKitTheme();
  return <View className="gap-3" style={{ gap: t.spacing.sm }}>
    {!items.length ? <NKText tone="muted">No uploads queued</NKText>
      : items.map((item) => <UploadProgressCard key={item.id} item={item}
        onRetry={onRetry} onCancel={onCancel} onRemove={onRemove} />)}
  </View>;
}
export function BulkUploadManager({ title = "Bulk upload", items, onPick, onStart,
  onRetry, onCancel, onRemove, disabled, busy }: {
  title?: string; items: readonly UploadItem[];
  onPick: () => void | Promise<void>; onStart: () => void | Promise<void>;
  onRetry?: (id: string) => void; onCancel?: (id: string) => void;
  onRemove?: (id: string) => void; disabled?: boolean; busy?: boolean;
}) {
  const t = useNativeKitTheme();
  const pending = items.filter((item) => item.state === "queued").length;
  const confirmed = items.filter((item) => item.state === "completed").length;
  return <View style={{ gap: t.spacing.md }}>
    <NKText variant="heading">{title}</NKText>
    <NKText tone="muted">{confirmed} completed · {pending} queued · {items.length} total</NKText>
    <View style={{ flexDirection: "row", gap: t.spacing.sm, flexWrap: "wrap" }}>
      <Button variant="outline" disabled={disabled}
        onPress={() => { void onPick(); }}>Add files</Button>
      <Button disabled={disabled || pending === 0} loading={busy}
        onPress={() => { void onStart(); }}>Start upload</Button>
    </View>
    <UploadQueue items={items} onRetry={onRetry} onCancel={onCancel} onRemove={onRemove} />
  </View>;
}
