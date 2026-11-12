// Gluestack UI v5 source: https://github.com/gluestack/gluestack-ui (MIT).
// Adapted only to handle the React Native system appearance mode correctly.
import React, { useEffect } from "react";
import { Appearance, View, type ViewProps } from "react-native";
import { OverlayProvider } from "@gluestack-ui/core/overlay/creator";
import { ToastProvider } from "@gluestack-ui/core/toast/creator";
export type ModeType = "light" | "dark" | "system";
export function GluestackUIProvider({ mode = "system", children, style }: {
  mode?: ModeType; children?: React.ReactNode; style?: ViewProps["style"];
}) {
  useEffect(() => {
    // RN 0.88 uses "auto" to restore system appearance.
    Appearance.setColorScheme(mode === "system" ? "auto" : mode);
    return () => Appearance.setColorScheme("auto");
  }, [mode]);
  return <View style={[{ flex: 1 }, style]}>
    <OverlayProvider><ToastProvider>{children}</ToastProvider></OverlayProvider>
  </View>;
}
