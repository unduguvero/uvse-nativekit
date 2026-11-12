import React, { useEffect, useRef, useState } from "react";
import { Animated, Pressable, View } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { useReducedMotion } from "../motion/motion";
import { NKText } from "../layouts/surface";
import type { NavigationItem, NavigationProps } from "./navigation";

/** Animated indicator with stable equal-width tabs. Host handles route/content changes. */
export function AnimatedTabs({ items, value, onChange }: NavigationProps) {
  const t = useNativeKitTheme();
  const reduced = useReducedMotion();
  const index = Math.max(0, items.findIndex((item) => item.key === value));
  const [width, setWidth] = useState(0);
  const position = useRef(new Animated.Value(index)).current;
  useEffect(() => {
    if (reduced) { position.setValue(index); return; }
    const animation = Animated.timing(position, {
      toValue: index, duration: t.motion.standard, useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [index, position, reduced, t.motion.standard]);
  const count = Math.max(1, items.length);
  const cellWidth = width / count;
  return <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    accessibilityRole="tablist" style={{
      flexDirection: "row", position: "relative", minHeight: 48,
      borderBottomWidth: 1, borderColor: t.colors.border,
    }}>
    {width > 0 ? <Animated.View pointerEvents="none" style={{
      position: "absolute", bottom: 0, height: 3,
      width: cellWidth, backgroundColor: t.colors.primary,
      transform: [{ translateX: Animated.multiply(position, cellWidth) }],
    }} /> : null}
    {items.map((item: NavigationItem) =>
      <Pressable key={item.key} accessibilityRole="tab"
        accessibilityState={{ selected: item.key === value, disabled: item.disabled }}
        disabled={item.disabled} onPress={() => onChange(item.key)}
        style={{ flex: 1, minHeight: 48, paddingHorizontal: 4, justifyContent: "center",
          alignItems: "center", opacity: item.disabled ? 0.5 : 1 }}>
        <NKText variant="caption" numberOfLines={1}
          style={{ color: item.key === value ? t.colors.primary : t.colors.muted,
            fontWeight: item.key === value ? "700" : "400" }}>{item.label}</NKText>
      </Pressable>)}
  </View>;
}
