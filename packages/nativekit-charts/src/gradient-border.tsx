import { Box as View } from "@uvse/nativekit/ui/box";
import React from "react";
import { type StyleProp, type ViewStyle } from "react-native";
import { useNativeKitTheme } from "@uvse/nativekit";
import { GradientBackground } from "./graphics";

export function GradientBorder({ children, colors, thickness = 1.5, radius = 16,
  style }: {
  children: React.ReactNode; colors?: readonly [string, string];
  thickness?: number; radius?: number; style?: StyleProp<ViewStyle>;
}) {
  const t = useNativeKitTheme();
  return <GradientBackground colors={colors} radius={radius} style={style}>
    <View style={{ margin: thickness, padding: t.spacing.md,
      backgroundColor: t.colors.surface, borderRadius: Math.max(0, radius - thickness) }}>
      {children}
    </View>
  </GradientBackground>;
}
