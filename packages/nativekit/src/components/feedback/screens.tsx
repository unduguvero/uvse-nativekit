import React from "react";
import { ActivityIndicator, View, type StyleProp, type ViewStyle } from "react-native";
import { Button } from "../buttons/button";
import { useNativeKitTheme } from "../../providers/provider";
import { Card, NKText } from "../layouts/surface";
import { defaultStateCopy, type ScreenState } from "../../utils/states";

export function StateView({
  state, title, message, actionLabel, onAction, illustration, fullScreen = false, style,
}: {
  state: ScreenState; title?: string; message?: string;
  actionLabel?: string; onAction?: () => void; illustration?: React.ReactNode;
  fullScreen?: boolean; style?: StyleProp<ViewStyle>;
}) {
  const t = useNativeKitTheme();
  const copy = defaultStateCopy[state];
  const body = <View accessibilityLiveRegion="polite" style={{
    alignItems: "center", justifyContent: "center", gap: t.spacing.md,
    padding: t.spacing.lg, minHeight: fullScreen ? undefined : 200,
  }}>
    {illustration ?? (state === "loading"
      ? <ActivityIndicator size="large" color={t.colors.primary} />
      : <View style={{ width: 60, height: 60, borderRadius: t.radius.full,
        backgroundColor: t.colors.inset, alignItems: "center", justifyContent: "center" }}>
        <NKText variant="title" tone={state === "error" || state === "unauthorized" ? "danger"
          : state === "success" ? "success" : "muted"}>
          {state === "success" ? "✓" : state === "error" ? "!" : state === "empty" ? "∅" : "•"}
        </NKText>
      </View>)}
    <NKText variant="heading" style={{ textAlign: "center" }}>{title ?? copy.title}</NKText>
    <NKText tone="muted" style={{ textAlign: "center" }}>{message ?? copy.message}</NKText>
    {onAction && actionLabel ? <Button onPress={onAction}>{actionLabel}</Button> : null}
  </View>;
  if (fullScreen) return <View style={[{ flex: 1, justifyContent: "center", backgroundColor: t.colors.canvas }, style]}>{body}</View>;
  return <Card level="surface" style={style}>{body}</Card>;
}
export const LoadingScreen = (props: Omit<React.ComponentProps<typeof StateView>, "state">) => <StateView {...props} state="loading" fullScreen />;
export const EmptyScreen = (props: Omit<React.ComponentProps<typeof StateView>, "state">) => <StateView {...props} state="empty" fullScreen />;
export const ErrorScreen = (props: Omit<React.ComponentProps<typeof StateView>, "state">) => <StateView {...props} state="error" fullScreen />;
export const SuccessScreen = (props: Omit<React.ComponentProps<typeof StateView>, "state">) => <StateView {...props} state="success" fullScreen />;
