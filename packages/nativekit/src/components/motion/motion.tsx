import React, { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo, Animated, View, type StyleProp, type ViewStyle,
} from "react-native";
import { useNativeKitTheme } from "../../providers/provider";

/** Android/iOS accessibility preference; avoids repeating motion for sensitive users. */
export function useReducedMotion() {
  // Conservative default avoids animating before the OS preference is resolved.
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((value) => { if (mounted) setReduced(value); })
      .catch(() => {});
    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduced);
    return () => { mounted = false; subscription.remove(); };
  }, []);
  return reduced;
}

export function Skeleton({
  width = "100%", height = 16, radius = 8, animate = true, style, label = "Loading content",
}: {
  width?: number | string; height?: number; radius?: number; animate?: boolean;
  style?: StyleProp<ViewStyle>; label?: string;
}) {
  const t = useNativeKitTheme();
  const reduced = useReducedMotion();
  const opacity = useRef(new Animated.Value(0.65)).current;
  useEffect(() => {
    if (!animate || reduced) { opacity.setValue(0.8); return; }
    const animation = Animated.loop(Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 680, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 0.55, duration: 680, useNativeDriver: true }),
    ]));
    animation.start();
    return () => animation.stop();
  }, [animate, reduced, opacity]);
  return <Animated.View accessible accessibilityLabel={label} accessibilityRole="progressbar"
    style={[{ width: width as ViewStyle["width"], height, borderRadius: radius,
      backgroundColor: t.colors.skeleton, opacity }, style]} />;
}

export function CardSkeleton({ rows = 3 }: { rows?: number }) {
  const t = useNativeKitTheme();
  return <View style={{ gap: t.spacing.md, padding: t.spacing.md,
    backgroundColor: t.colors.surface, borderRadius: t.radius.lg }}>
    <Skeleton width="55%" height={22} />
    {Array.from({ length: Math.max(1, Math.min(rows, 20)) }, (_, i) =>
      <Skeleton key={i} width={i === rows - 1 ? "70%" : "100%"} height={14} />)}
  </View>;
}
