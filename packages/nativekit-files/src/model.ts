export type FileKind = "document" | "image" | "other";
export interface FileDescriptor {
  id: string;
  name: string;
  sizeBytes: number;
  mimeType?: string;
  kind?: FileKind;
  uri?: string;
  thumbnailUri?: string;
}
export interface FileLimits {
  maxCount?: number;
  maxSizeBytes?: number;
  allowedMimeTypes?: readonly string[];
}
export type FileValidationError = {
  id: string;
  code: "invalid_id" | "invalid_size" | "too_large" | "unsupported_type" | "too_many" | "duplicate";
  message: string;
};
/** Metadata-only validation. The host and server must inspect real bytes and authorize destinations. */
export function validateFileDescriptors(
  files: readonly FileDescriptor[], limits: FileLimits = {},
): { accepted: FileDescriptor[]; rejected: FileValidationError[] } {
  const accepted: FileDescriptor[] = [];
  const rejected: FileValidationError[] = [];
  const ids = new Set<string>();
  const maxCount = Math.max(0, limits.maxCount ?? Number.POSITIVE_INFINITY);
  for (const file of files) {
    let code: FileValidationError["code"] | undefined;
    if (!file.id.trim() || !file.name.trim()) code = "invalid_id";
    else if (!Number.isFinite(file.sizeBytes) || file.sizeBytes < 0) code = "invalid_size";
    else if (ids.has(file.id)) code = "duplicate";
    else if (file.sizeBytes > (limits.maxSizeBytes ?? Number.POSITIVE_INFINITY)) code = "too_large";
    else if (limits.allowedMimeTypes && !limits.allowedMimeTypes.includes(file.mimeType ?? "")) {
      code = "unsupported_type";
    } else if (accepted.length >= maxCount) code = "too_many";
    ids.add(file.id);
    if (code) rejected.push({ id: file.id, code, message: file.name + ": " + code.replaceAll("_", " ") });
    else accepted.push(file);
  }
  return { accepted, rejected };
}
export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "Unknown size";
  if (bytes < 1024) return Math.round(bytes) + " B";
  if (bytes < 1024 ** 2) return (bytes / 1024).toFixed(1) + " KB";
  if (bytes < 1024 ** 3) return (bytes / 1024 ** 2).toFixed(1) + " MB";
  return (bytes / 1024 ** 3).toFixed(1) + " GB";
}
export type UploadState = "queued" | "uploading" | "processing" | "completed" | "failed" | "cancelled";
export interface UploadItem extends FileDescriptor {
  state: UploadState;
  progress: number;
  error?: string;
  remoteId?: string;
}
export function aggregateUploadProgress(items: readonly UploadItem[]) {
  const total = items.length;
  const completed = items.filter((item) => item.state === "completed").length;
  const failed = items.filter((item) => item.state === "failed").length;
  const active = items.filter((item) => item.state === "uploading" || item.state === "processing").length;
  const progress = total ? items.reduce((sum, item) => sum + Math.min(1, Math.max(0, item.progress)), 0) / total : 0;
  return { total, completed, failed, active, progress };
}
