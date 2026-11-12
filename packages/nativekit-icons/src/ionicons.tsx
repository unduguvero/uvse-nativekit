import React from "react";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useNativeKitTheme } from "@uvse/nativekit";
import { resolveStateIcon } from "./icon-state";

export type IoniconName = React.ComponentProps<typeof Ionicons>["name"];
/** Modern per-family font icon package. Import only when your app installs Ionicons. */
/** An outline/filled name pair can be supplied for active navigation.
 * Example: name="home-outline" activeName="home" active={selected}. */
export function Ionicon({ name, activeName, active = false, size = 20, color,
  activeColor, disabled = false, accessibilityLabel }: {
  name: IoniconName;
  activeName?: IoniconName;
  active?: boolean;
  size?: number;
  color?: string;
  activeColor?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
}) {
  const t = useNativeKitTheme();
  const displayed = resolveStateIcon(name, activeName, active);
  const tint = disabled ? t.colors.muted : active
    ? activeColor ?? t.colors.primary
    : color ?? t.colors.foreground;
  return <Ionicons name={displayed} size={size} color={tint}
    accessibilityLabel={accessibilityLabel} />;
}
