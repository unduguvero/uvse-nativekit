import React from "react";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useNativeKitTheme } from "@uvse/nativekit";

export type IoniconName = React.ComponentProps<typeof Ionicons>["name"];
/** Modern per-family font icon package. Import only when your app installs Ionicons. */
export function Ionicon({ name, size = 20, color, accessibilityLabel }: {
  name: IoniconName; size?: number; color?: string; accessibilityLabel?: string;
}) {
  const t = useNativeKitTheme();
  return <Ionicons name={name} size={size} color={color ?? t.colors.foreground}
    accessibilityLabel={accessibilityLabel} />;
}
