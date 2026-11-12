import { Box as View } from "@uvse/nativekit/ui/box";
import React from "react";
import { type StyleProp, type ViewProps, type ViewStyle } from "react-native";
import { A11y, announce } from "react-native-a11y";
import { NKText, useNativeKitTheme } from "@uvse/nativekit";
export * from "./labels";

/** Opt-in native focus/keyboard features for Expo development builds or bare RN. */
export { A11y, announce };

export function AccessibleFocusFrame({ children, ...props }: ViewProps) {
  return <A11y.FocusFrame {...props}>{children}</A11y.FocusFrame>;
}
/** Must be rendered below AccessibleFocusFrame. Use inside a visible dialog or sheet. */
export function AccessibleFocusTrap({ children, forceLock = true, ...props }:
  ViewProps & { forceLock?: boolean }) {
  return <A11y.FocusTrap {...props} forceLock={forceLock}>{children}</A11y.FocusTrap>;
}
export function AccessiblePaneTitle({ title, displayed = true }: {
  title: string; displayed?: boolean;
}) {
  return <A11y.PaneTitle title={title} displayed={displayed} />;
}
export function AccessibleScreenChange({ title, displayed = true }: {
  title: string; displayed?: boolean;
}) {
  return <A11y.ScreenChange title={title} displayed={displayed} />;
}
/** Use the native accessibility wrapper's own callback contracts (e.g. onBlur(): void).
 * React Native PressableProps use onBlur(event), which cannot be forwarded unchanged.
 * Consumers must pass the callback shape accepted by react-native-a11y, not a fabricated event.
 */
export type AccessibleActionProps = Omit<
  React.ComponentProps<typeof A11y.Pressable>,
  "children" | "accessibilityLabel" | "onPress" | "disabled" | "style" | "focusStyle"
> & {
  label: string;
  children: React.ReactNode;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};
export function AccessibleAction({ label, children, onPress, disabled, ...props }: AccessibleActionProps) {
  const t = useNativeKitTheme();
  return <A11y.Pressable {...props} accessibilityRole="button" accessibilityLabel={label}
    accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
    focusStyle={{ borderColor: t.colors.focus, borderWidth: 2 }}
    style={[{ minHeight: 48, justifyContent: "center" }, props.style]}>
    {children}
  </A11y.Pressable>;
}
export function FocusOrder({ children }: { children: React.ReactNode }) {
  return <A11y.Order>{children}</A11y.Order>;
}
export function FocusIndex({ index, children }: { index: number; children: React.ReactNode }) {
  return <A11y.Index index={index}>{children}</A11y.Index>;
}
export function AccessibleInfo({ title, children }: { title: string; children: React.ReactNode }) {
  const t = useNativeKitTheme();
  return <View className="rounded-xl border border-border bg-card gap-2 p-4" accessibilityRole="summary" accessibilityLabel={title}
    style={{ padding: t.spacing.md, borderWidth: 1,
      borderColor: t.colors.border, borderRadius: t.radius.md, gap: t.spacing.sm }}>
    <NKText variant="heading">{title}</NKText>
    {children}
  </View>;
}
