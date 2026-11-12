import React from "react";
import type { LucideIcon, LucideProps } from "lucide-react-native";
import {
  Button, type ButtonVariant, useNativeKitTheme,
} from "@uvse/nativekit";
import { resolveStateIcon } from "./icon-state";

export { resolveStateIcon } from "./icon-state";

/** Basic theme-aware Lucide adapter. Uses individually imported SVG components,
 * never a dynamically indexed registry that can pull in the entire icon set. */
export function Icon({ component: Component, color, size = 20, ...props }:
  Omit<LucideProps, "ref"> & { component: LucideIcon }) {
  const theme = useNativeKitTheme();
  return <Component {...props} size={size} color={color ?? theme.colors.foreground} />;
}

export type StateIconProps =
  Omit<LucideProps, "ref" | "size" | "color" | "strokeWidth" | "fill"> & {
    /** Outline/default glyph. */
    icon: LucideIcon;
    /** Optional alternate glyph for the selected/on state. */
    activeIcon?: LucideIcon;
    /** Controlled state: navigation or parent state is the single source of truth. */
    active: boolean;
    size?: number;
    color?: string;
    activeColor?: string;
    disabled?: boolean;
    strokeWidth?: number;
    activeStrokeWidth?: number;
    /** An explicit fill is optional. Lucide icons generally remain stroke-based. */
    fill?: string;
    activeFill?: string;
  };

/** Two-glyph icon with themed selected/unselected colors.
 * Prefer different icon shapes (e.g. Bell vs BellRing); for families with
 * fill variants, specify activeFill or use the Ionicons state adapter. */
export function StateIcon({
  icon, activeIcon, active, color, activeColor, disabled = false,
  size = 20, strokeWidth = 2, activeStrokeWidth = 2.4,
  fill = "none", activeFill, ...props
}: StateIconProps) {
  const t = useNativeKitTheme();
  const Component = resolveStateIcon(icon, activeIcon, active);
  const tint = disabled ? t.colors.muted : active
    ? activeColor ?? t.colors.primary
    : color ?? t.colors.muted;
  return <Component {...props} size={size} color={tint}
    strokeWidth={active ? activeStrokeWidth : strokeWidth}
    fill={active ? (activeFill ?? fill) : fill} />;
}

export interface StateIconButtonProps
  extends Pick<StateIconProps, "icon" | "activeIcon" | "active" | "size" |
    "color" | "activeColor" | "activeFill" | "strokeWidth" | "activeStrokeWidth"> {
  /** Required visible-independent label for icon-only buttons. */
  accessibilityLabel: string;
  /** Optional state-specific accessible label. */
  activeAccessibilityLabel?: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: ButtonVariant;
}

/** Controlled, accessible Gluestack-backed icon button.
 * This component does NOT toggle itself: update active in onPress, or derive
 * active from the current route. Keeps URL/router state authoritative. */
export function StateIconButton({
  icon, activeIcon, active, size = 20, color, activeColor, activeFill,
  strokeWidth, activeStrokeWidth, accessibilityLabel, activeAccessibilityLabel,
  onPress, disabled = false, variant,
}: StateIconButtonProps) {
  return <Button
    variant={variant ?? (active ? "soft" : "ghost")}
    disabled={disabled}
    onPress={onPress}
    accessibilityLabel={active && activeAccessibilityLabel
      ? activeAccessibilityLabel : accessibilityLabel}
    accessibilityState={{ selected: active, disabled }}
    style={{ minWidth: 44, minHeight: 44, paddingHorizontal: 10, paddingVertical: 8 }}>
    <StateIcon icon={icon} activeIcon={activeIcon} active={active}
      disabled={disabled} size={size} color={color} activeColor={activeColor}
      activeFill={activeFill}
      strokeWidth={strokeWidth} activeStrokeWidth={activeStrokeWidth} />
  </Button>;
}
