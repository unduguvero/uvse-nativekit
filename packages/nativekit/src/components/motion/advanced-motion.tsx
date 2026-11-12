import React, { useEffect, useRef, useState } from "react";
import { Animated, View, type StyleProp, type ViewStyle } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { useReducedMotion } from "./motion";

export function ShimmerSkeleton({ width = "100%", height = 16, radius = 8,
  style }: {
  width?: number | string; height?: number; radius?: number; style?: StyleProp<ViewStyle>;
}) {
  const t = useNativeKitTheme();
  const reduced = useReducedMotion();
  const translation = useRef(new Animated.Value(-1)).current;
  const [measuredWidth, setMeasuredWidth] = useState(160);
  useEffect(() => {
    if (reduced) return;
    const anim = Animated.loop(Animated.timing(translation, {
      toValue: 1, duration: 1150, useNativeDriver: true,
    }));
    anim.start();
    return () => anim.stop();
  }, [reduced, translation]);
  return <View accessibilityRole="progressbar" accessibilityLabel="Loading content"
    onLayout={(event) => setMeasuredWidth(event.nativeEvent.layout.width)}
    style={[{ width: width as ViewStyle["width"], height, borderRadius: radius,
      backgroundColor: t.colors.skeleton, overflow: "hidden" }, style]}>
    {!reduced ? <Animated.View style={{
      position: "absolute", top: 0, bottom: 0, left: 0, width: "35%",
      backgroundColor: t.colors.surface, opacity: 0.55,
      transform: [{ translateX: translation.interpolate({ inputRange: [-1, 1],
        outputRange: [-measuredWidth * 0.5, measuredWidth * 1.2] }) }],
    }} /> : null}
  </View>;
}
/** Animated width (JS driver) for short progress bars; use static progress for high-frequency updates. */
export function AnimatedProgressBar({ value, max = 100, durationMs = 240,
  accessibilityLabel = "Progress" }: {
  value: number; max?: number; durationMs?: number; accessibilityLabel?: string;
}) {
  const t = useNativeKitTheme();
  const reduced = useReducedMotion();
  const ratio = max > 0 && Number.isFinite(value) ? Math.max(0, Math.min(1, value / max)) : 0;
  const animated = useRef(new Animated.Value(ratio)).current;
  useEffect(() => {
    if (reduced) { animated.setValue(ratio); return; }
    const animation = Animated.timing(animated, { toValue: ratio,
      duration: durationMs, useNativeDriver: false });
    animation.start();
    return () => animation.stop();
  }, [animated, ratio, reduced, durationMs]);
  return <View accessible accessibilityRole="progressbar" accessibilityLabel={accessibilityLabel}
    accessibilityValue={{ min: 0, max: 100, now: Math.round(ratio * 100) }}
    style={{ height: 8, borderRadius: t.radius.full, backgroundColor: t.colors.inset, overflow: "hidden" }}>
    <Animated.View style={{ height: "100%", backgroundColor: t.colors.primary,
      width: animated.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }) }} />
  </View>;
}
export function SlideIn({ children, distance = 18, style }: {
  children: React.ReactNode; distance?: number; style?: StyleProp<ViewStyle>;
}) {
  const reduced = useReducedMotion();
  const t = useNativeKitTheme();
  const opacity = useRef(new Animated.Value(0)).current;
  const movement = useRef(new Animated.Value(distance)).current;
  useEffect(() => {
    if (reduced) { opacity.setValue(1); movement.setValue(0); return; }
    const animation = Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: t.motion.standard, useNativeDriver: true }),
      Animated.timing(movement, { toValue: 0, duration: t.motion.standard, useNativeDriver: true }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [opacity, movement, distance, reduced, t.motion.standard]);
  return <Animated.View style={[style, { opacity, transform: [{ translateY: movement }] }]}>
    {children}
  </Animated.View>;
}
