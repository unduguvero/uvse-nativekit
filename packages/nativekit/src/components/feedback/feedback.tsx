import React, {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
} from "react";
import { ActivityIndicator, Animated, Pressable, View } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { useReducedMotion } from "../motion/motion";
import { NKText, Surface } from "../layouts/surface";
import {
  patchToast, toastLifetime, upsertToast, type ToastRecord, type ToastSeverity,
} from "../../utils/toast-utils";

export type FeedbackTone = ToastSeverity;
export type ToastInput = Omit<ToastRecord, "id" | "createdAt">;
type ToastAPI = {
  notify: (toast: ToastInput) => number;
  update: (id: number, patch: Partial<ToastInput>) => void;
  dismiss: (id: number) => void;
  clear: () => void;
};
const ToastContext = createContext<ToastAPI | null>(null);
let nextToastId = 1;
export type ToastPlacement = "top" | "bottom";
export function ToastProvider({ children, maxVisible = 3, topInset = 0,
  bottomInset = 0, placement = "top" }: {
  children: React.ReactNode; maxVisible?: number; topInset?: number;
  bottomInset?: number; placement?: ToastPlacement;
}) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const toastsRef = useRef<ToastRecord[]>([]);
  const commit = useCallback((items: ToastRecord[]) => {
    toastsRef.current = items;
    setToasts(items);
  }, []);
  const dismiss = useCallback((id: number) =>
    commit(toastsRef.current.filter((t) => t.id !== id)), [commit]);
  const clear = useCallback(() => commit([]), [commit]);
  const notify = useCallback((input: ToastInput) => {
    const existing = input.key ? toastsRef.current.find((t) => t.key === input.key) : undefined;
    const id = existing?.id ?? nextToastId++;
    const item: ToastRecord = { ...input, id, createdAt: Date.now() };
    commit(upsertToast(toastsRef.current, item, maxVisible));
    return id;
  }, [maxVisible, commit]);
  const update = useCallback((id: number, patch: Partial<ToastInput>) => {
    commit(patchToast(toastsRef.current, id, { ...patch, createdAt: Date.now() }));
  }, [commit]);
  useEffect(() => {
    const timers = toasts.filter((t) => toastLifetime(t) !== 0).map((t) =>
      setTimeout(() => dismiss(t.id), Math.max(0, t.createdAt + toastLifetime(t) - Date.now())));
    return () => timers.forEach(clearTimeout);
  }, [toasts, dismiss]);
  const api = useMemo(() => ({ notify, update, dismiss, clear }), [notify, update, dismiss, clear]);
  return <ToastContext.Provider value={api}>
    {children}
    <ToastViewport toasts={toasts} dismiss={dismiss} topInset={topInset}
      bottomInset={bottomInset} placement={placement} />
  </ToastContext.Provider>;
}
export function useToast(): ToastAPI {
  const api = useContext(ToastContext);
  if (!api) throw new Error("useToast requires ToastProvider");
  return api;
}
function ToastItem({ toast, dismiss }: {
  toast: ToastRecord; dismiss: (id: number) => void;
}) {
  const t = useNativeKitTheme();
  const reduced = useReducedMotion();
  const opacity = useRef(new Animated.Value(reduced ? 1 : 0)).current;
  useEffect(() => {
    if (reduced) { opacity.setValue(1); return; }
    const anim = Animated.timing(opacity, { toValue: 1, duration: t.motion.quick,
      useNativeDriver: true });
    anim.start(); return () => anim.stop();
  }, [opacity, reduced, t.motion.quick]);
  const color = toast.tone === "loading" ? t.colors.info : t.colors[toast.tone ?? "info"];
  return <Animated.View style={{ opacity }}>
    <Surface level="floating" accessibilityLiveRegion={toast.tone === "danger" ? "assertive" : "polite"}
      style={{ borderLeftWidth: 4, borderLeftColor: color,
        flexDirection: "row", alignItems: "center", gap: 10 }}>
      {toast.tone === "loading" ? <ActivityIndicator size="small" color={t.colors.info} /> : null}
      <View style={{ flex: 1, gap: 3 }}>
        {toast.title ? <NKText variant="label">{toast.title}</NKText> : null}
        <NKText variant="caption">{toast.message}</NKText>
      </View>
      {toast.onAction && toast.actionLabel ? <Pressable accessibilityRole="button"
        onPress={() => { toast.onAction?.(); dismiss(toast.id); }}>
        <NKText variant="label" style={{ color: t.colors.primary }}>{toast.actionLabel}</NKText>
      </Pressable> : null}
      <Pressable accessibilityRole="button" accessibilityLabel="Dismiss notification"
        onPress={() => dismiss(toast.id)} hitSlop={12}>
        <NKText tone="muted">×</NKText>
      </Pressable>
    </Surface>
  </Animated.View>;
}
function ToastViewport({ toasts, dismiss, topInset, bottomInset, placement }: {
  toasts: readonly ToastRecord[]; dismiss: (id: number) => void;
  topInset: number; bottomInset: number; placement: ToastPlacement;
}) {
  if (!toasts.length) return null;
  return <View pointerEvents="box-none" style={{
    position: "absolute", left: 16, right: 16,
    ...(placement === "top" ? {top: Math.max(0, topInset) + 12}
      : {bottom: Math.max(0, bottomInset) + 12}),
    zIndex: 10000, gap: 8,
  }}>{toasts.map((toast) => <ToastItem key={toast.id} toast={toast} dismiss={dismiss} />)}</View>;
}
export function InlineAlert({ tone = "info", title, message, actionLabel, onAction }: ToastInput) {
  const t = useNativeKitTheme();
  return <Surface level="inset" style={{ borderLeftWidth: 3,
    borderLeftColor: t.colors[tone === "loading" ? "info" : tone], gap: t.spacing.sm }}
    accessibilityLiveRegion={tone === "danger" ? "assertive" : "polite"}>
    {title ? <NKText variant="label">{title}</NKText> : null}
    <NKText>{message}</NKText>
    {actionLabel && onAction ? <Pressable accessibilityRole="button" onPress={onAction}>
      <NKText variant="label" style={{ color: t.colors.primary }}>{actionLabel}</NKText>
    </Pressable> : null}
  </Surface>;
}
export function LoadingIndicator({ label = "Loading" }: { label?: string }) {
  const t = useNativeKitTheme();
  return <View style={{ alignItems: "center", gap: t.spacing.sm }}>
    <ActivityIndicator accessibilityLabel={label} color={t.colors.primary} />
    <NKText tone="muted" variant="caption">{label}</NKText>
  </View>;
}
