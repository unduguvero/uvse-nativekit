import React, { useEffect, useRef } from "react";
import { Animated, View, type ViewStyle } from "react-native";
import { useReducedMotion } from "./motion";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText } from "../layouts/surface";

/** One-time entrance animation. Avoid using it to convey essential state. */
export function FadeIn({ children, delayMs = 0, style }: {
  children: React.ReactNode; delayMs?: number; style?: ViewStyle;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const reduced = useReducedMotion();
  const t = useNativeKitTheme();
  useEffect(() => {
    if (reduced) { opacity.setValue(1); return; }
    const animation = Animated.timing(opacity, {
      toValue: 1, duration: t.motion.standard, delay: delayMs, useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [opacity, delayMs, reduced, t.motion.standard]);
  return <Animated.View style={[style, { opacity }]}>{children}</Animated.View>;
}
export function SuccessAnimation({ label = "Completed" }: { label?: string }) {
  const t = useNativeKitTheme();
  return <FadeIn><View accessibilityRole="text" accessibilityLabel={label}
    style={{ alignItems: "center", gap: 8 }}>
    <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: t.colors.inset,
      justifyContent: "center", alignItems: "center" }}>
      <NKText variant="heading" tone="success">✓</NKText>
    </View>
    <NKText variant="label" tone="success">{label}</NKText>
  </View></FadeIn>;
}
