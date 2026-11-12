export type ToastSeverity = "success" | "danger" | "warning" | "info" | "loading";
export type ToastRecord = {
  id: number; key?: string; title?: string; message: string; tone?: ToastSeverity;
  durationMs?: number; createdAt: number; actionLabel?: string; onAction?: () => void;
};
export function upsertToast(queue: readonly ToastRecord[], toast: ToastRecord, limit = 3): ToastRecord[] {
  const remaining = toast.key ? queue.filter((t) => t.key !== toast.key) : [...queue];
  return [...remaining, toast].slice(-Math.max(1, limit));
}
export function patchToast(queue: readonly ToastRecord[], id: number,
  patch: Partial<Omit<ToastRecord, "id">>): ToastRecord[] {
  return queue.map((toast) => toast.id === id ? { ...toast, ...patch } : toast);
}
export function toastLifetime(t: ToastRecord): number {
  return t.durationMs ?? (t.tone === "loading" ? 0 : 4500);
}
