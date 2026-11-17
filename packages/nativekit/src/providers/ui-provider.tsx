import React, { useMemo } from "react";
import { View } from "react-native";
import { vars } from "nativewind";
import { NativeKitProvider, useNativeKitTheme, type NativeKitProviderProps } from "./provider";
import { GluestackUIProvider } from "../ui/gluestack-ui-provider";
import { ToastProvider, type ToastPlacement } from "../components/feedback/feedback";

/** Convert a semantic hex color to Tailwind-compatible `R G B` channel values. */
function channels(color: string, fallback = "15 106 79"): string {
  const hex = color.trim().replace(/^#/, "");
  if (/^[a-f\d]{3}$/i.test(hex)) {
    return [...hex].map(ch => parseInt(ch + ch, 16)).join(" ");
  }
  if (/^[a-f\d]{6}$/i.test(hex)) {
    return [0,2,4].map(i => parseInt(hex.slice(i, i + 2), 16)).join(" ");
  }
  return fallback;
}

/** Keep Gluestack/NativeWind class tokens synchronized with NativeKitProvider,
 * including active color palettes and system/light/dark changes. */
function TokenScope({ children }: { children: React.ReactNode }) {
  const t = useNativeKitTheme();
  const tokens = useMemo(() => {
    const c = t.colors;
    return vars({
      "--background": channels(c.canvas),
      "--foreground": channels(c.foreground),
      "--card": channels(c.surface),
      "--card-foreground": channels(c.foreground),
      "--popover": channels(c.raised),
      "--popover-foreground": channels(c.foreground),
      "--primary": channels(c.primary),
      "--primary-foreground": channels(c.onPrimary, "255 255 255"),
      "--secondary": channels(c.secondary),
      "--secondary-foreground": channels(c.onSecondary),
      "--muted": channels(c.inset),
      "--muted-foreground": channels(c.muted),
      "--accent": channels(c.accent),
      "--accent-foreground": channels(c.onAccent),
      "--border": channels(c.border),
      "--input": channels(c.borderStrong),
      "--ring": channels(c.focus),
      "--destructive": channels(c.danger),
      "--success": channels(c.success),
      "--warning": channels(c.warning),
      "--info": channels(c.info),
    });
  }, [t]);
  return <View className="will-change-variable" style={[{ flex: 1 }, tokens]}>{children}</View>;
}

/** Standard host for all UVSE NativeKit components.
 *
 * Both Gluestack's overlay/Toast contexts and NativeKit's semantic themes
 * are provided here. Consumers import `@uvse/nativekit/styles.css` once in
 * their Expo app's root CSS file. They do not create a second Gluestack provider.
 */
export interface NativeKitUIProviderProps extends NativeKitProviderProps {
  toastPlacement?: ToastPlacement;
  toastTopInset?: number;
  toastBottomInset?: number;
}
export function NativeKitUIProvider({
  children, mode = "system", palette = "uvse", overrides,
  toastPlacement = "top", toastTopInset = 0, toastBottomInset = 0,
}: NativeKitUIProviderProps) {
  return <NativeKitProvider mode={mode} palette={palette} overrides={overrides}>
    <TokenScope>
      <GluestackUIProvider mode={mode}>
        <ToastProvider placement={toastPlacement} topInset={toastTopInset}
          bottomInset={toastBottomInset}>{children}</ToastProvider>
      </GluestackUIProvider>
    </TokenScope>
  </NativeKitProvider>;
}
