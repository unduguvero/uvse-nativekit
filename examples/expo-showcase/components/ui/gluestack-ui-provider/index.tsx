// Gluestack UI v5 source: https://github.com/gluestack/gluestack-ui (MIT).
// Adapted only to handle the React Native system appearance mode correctly.
import React, { useEffect } from "react";
import { Appearance, View, type ColorSchemeName, type ViewProps } from "react-native";
import { OverlayProvider } from "@gluestack-ui/core/overlay/creator";
import { ToastProvider } from "@gluestack-ui/core/toast/creator";
export type ModeType = "light" | "dark" | "system";
export function GluestackUIProvider({ mode = "system", children, style }: {
  mode?: ModeType; children?: React.ReactNode; style?: ViewProps["style"];
}) {
  useEffect(() => {
    const scheme: ColorSchemeName = mode === "system" ? null : mode;
    Appearance.setColorScheme(scheme);
    return () => Appearance.setColorScheme(null);
  }, [mode]);
  return <View style={[{ flex: 1 }, style]}>
    <OverlayProvider><ToastProvider>{children}</ToastProvider></OverlayProvider>
  </View>;
}
