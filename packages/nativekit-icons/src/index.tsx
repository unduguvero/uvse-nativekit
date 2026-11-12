import React from "react";
import type { LucideIcon, LucideProps } from "lucide-react-native";
import { useNativeKitTheme } from "@uvse/nativekit";

/** Pass an imported Lucide icon component; avoids a global icon registry. */
export function Icon({ component: Component, color, size = 20, ...props }:
  Omit<LucideProps, "ref"> & { component: LucideIcon }) {
  const theme = useNativeKitTheme();
  return <Component {...props} size={size} color={color ?? theme.colors.foreground} />;
}
