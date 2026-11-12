import { useCallback, useEffect, useRef, useState } from "react";
import { aggregateUploadProgress, validateFileDescriptors,
  type FileDescriptor, type FileLimits, type FileValidationError, type UploadItem } from "./model";

export interface UploadTransportResult {
  state: "completed" | "processing";
  remoteId?: string;
}
export type UploadTransport = (file: FileDescriptor,
  context: { signal: AbortSignal; onProgress: (ratio: number) => void }) => Promise<UploadTransportResult>;
export interface UploadQueueOptions {
  transport: UploadTransport; limits?: FileLimits; concurrency?: number;
}
/** Server responses, not local progress, decide whether an upload is complete. */
export function useUploadQueue({ transport, limits, concurrency = 2 }: UploadQueueOptions) {
  const [items, setItems] = useState<UploadItem[]>([]);
  const itemsRef = useRef<UploadItem[]>([]);
  const active = useRef(new Map<string, AbortController>());
  const running = useRef(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
    mounted.current = false;
    active.current.forEach((controller) => controller.abort());
    active.current.clear();
    };
  }, []);
  const commit = useCallback((fn: (old: UploadItem[]) => UploadItem[]) => {
    const next = fn(itemsRef.current);
    itemsRef.current = next;
    if (mounted.current) setItems(next);
  }, []);
  const update = useCallback((id: string, change: Partial<UploadItem>) => {
    commit((old) => old.map((item) => item.id === id ? { ...item, ...change } : item));
  }, [commit]);
  const add = useCallback((files: readonly FileDescriptor[]): FileValidationError[] => {
    const ids = new Set(itemsRef.current.map((item) => item.id));
    const duplicates: FileValidationError[] = files.filter((f) => ids.has(f.id))
      .map((f) => ({ id: f.id, code: "duplicate", message: f.name + ": already queued" }));
    const newFiles = files.filter((f) => !ids.has(f.id));
    const maxCount = limits?.maxCount === undefined ? undefined :
      Math.max(0, limits.maxCount - itemsRef.current.length);
    const result = validateFileDescriptors(newFiles, { ...limits, maxCount });
    commit((old) => [...old, ...result.accepted.map((file) =>
      ({ ...file, state: "queued" as const, progress: 0 }))]);
    return [...duplicates, ...result.rejected];
  }, [commit, limits]);
  const cancel = useCallback((id: string) => {
    const item = itemsRef.current.find((entry) => entry.id === id);
    if (!item || (item.state !== "uploading" && item.state !== "queued")) return;
    active.current.get(id)?.abort();
    active.current.delete(id);
    update(id, { state: "cancelled", error: undefined });
  }, [update]);
  const remove = useCallback((id: string) => {
    active.current.get(id)?.abort();
    active.current.delete(id);
    commit((old) => old.filter((item) => item.id !== id));
  }, [commit]);
  const retry = useCallback((id: string) => {
    const item = itemsRef.current.find((entry) => entry.id === id);
    if (item && (item.state === "failed" || item.state === "cancelled") && !active.current.has(id)) {
      update(id, { state: "queued", progress: 0, error: undefined, remoteId: undefined });
    }
  }, [update]);
  const confirm = useCallback((id: string, remoteId: string) => {
    if (!remoteId.trim()) throw new Error("A server-confirmed identifier is required");
    if (!itemsRef.current.some((item) => item.id === id && item.state === "processing")) {
      throw new Error("Only a processing upload may be confirmed");
    }
    update(id, { state: "completed", progress: 1, remoteId });
  }, [update]);
  const uploadOne = useCallback(async (file: UploadItem) => {
    const controller = new AbortController();
    active.current.set(file.id, controller);
    update(file.id, { state: "uploading", progress: 0, error: undefined });
    try {
      const result = await transport(file, {
        signal: controller.signal,
        onProgress: (ratio) => {
          if (!controller.signal.aborted && Number.isFinite(ratio)) {
            update(file.id, { progress: Math.max(0, Math.min(1, ratio)) });
          }
        },
      });
      if (!controller.signal.aborted) {
        if (result.state !== "completed" && result.state !== "processing") {
          throw new Error("Upload handler returned an invalid result");
        }
        update(file.id, { state: result.state, progress: 1, remoteId: result.remoteId });
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        update(file.id, { state: "failed",
          error: error instanceof Error ? error.message : "Upload failed" });
      }
    } finally {
      active.current.delete(file.id);
    }
  }, [transport, update]);
  const start = useCallback(async () => {
    if (running.current) return;
    running.current = true;
    try {
      const queued = itemsRef.current.filter((item) => item.state === "queued");
      const size = Math.max(1, Math.min(8, Math.trunc(concurrency) || 1));
      for (let index = 0; index < queued.length && mounted.current; index += size) {
        await Promise.all(queued.slice(index, index + size)
          .filter((file) => itemsRef.current.some((item) => item.id === file.id && item.state === "queued"))
          .map(uploadOne));
      }
    } finally { running.current = false; }
  }, [concurrency, uploadOne]);
  return { items, add, start, cancel, remove, retry, confirm,
    summary: aggregateUploadProgress(items),
    busy: items.some((item) => item.state === "uploading") };
}
