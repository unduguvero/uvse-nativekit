import { Box as View } from "@uvse/nativekit/ui/box";
import React from "react";
import { type ViewStyle } from "react-native";
import LottieView from "lottie-react-native";
import { NKText, useNativeKitTheme, useReducedMotion } from "@uvse/nativekit";
import { motionPresentation, type MotionPhase } from "./state";
export * from "./state";

export type LottieSource = React.ComponentProps<typeof LottieView>["source"];
export interface LottieIllustrationProps {
  source: LottieSource;
  accessibilityLabel: string;
  fallback?: React.ReactNode;
  autoPlay?: boolean;
  loop?: boolean;
  width?: number;
  height?: number;
  onAnimationFinish?: (finished: boolean) => void;
  style?: ViewStyle;
}
/** Optional adapter. Ships no third-party animation assets or mandatory runtime in core. */
export function LottieIllustration({
  source, accessibilityLabel, fallback, autoPlay = true, loop = false,
  width = 120, height = 120, onAnimationFinish, style,
}: LottieIllustrationProps) {
  const theme = useNativeKitTheme();
  const reducedMotion = useReducedMotion();
  if (reducedMotion) {
    return <View className="items-center justify-center" accessible accessibilityRole="image" accessibilityLabel={accessibilityLabel}
      style={[{ width, height, justifyContent: "center", alignItems: "center",
        borderRadius: theme.radius.lg, backgroundColor: theme.colors.inset }, style]}>
      {fallback ?? <NKText variant="label" tone="muted">{accessibilityLabel}</NKText>}
    </View>;
  }
  return <View accessible accessibilityRole="image" accessibilityLabel={accessibilityLabel}
    style={[{ width, height, justifyContent: "center", alignItems: "center" }, style]}>
    <LottieView source={source} autoPlay={autoPlay} loop={loop}
      onAnimationFinish={onAnimationFinish}
      style={{ width: "100%", height: "100%" }} />
  </View>;
}
export function MotionStatus({
  phase, title, detail, sources, size = 112,
}: {
  phase: MotionPhase;
  title?: string;
  detail?: string;
  sources?: Partial<Record<MotionPhase, LottieSource>>;
  size?: number;
}) {
  const t = useNativeKitTheme();
  const meta = motionPresentation(phase);
  const source = sources?.[phase];
  return <View className="items-center gap-3 p-4" accessibilityLiveRegion="polite"
    style={{ alignItems: "center", gap: t.spacing.sm, padding: t.spacing.md }}>
    {source ? <LottieIllustration source={source}
      accessibilityLabel={title ?? meta.label} width={size} height={size} loop={meta.loop}
      fallback={<NKText variant="heading" tone={meta.tone}>{title ?? meta.label}</NKText>} />
      : <View style={{ width: size, minHeight: size, justifyContent: "center", alignItems: "center",
        borderRadius: t.radius.xl, backgroundColor: t.colors.inset }}>
        <NKText variant="heading" tone={meta.tone}>{phase === "success" ? "✓" : phase === "error" ? "!" : "•"}</NKText>
      </View>}
    <NKText variant="heading" style={{ textAlign: "center" }}>{title ?? meta.label}</NKText>
    {detail ? <NKText tone="muted" style={{ textAlign: "center" }}>{detail}</NKText> : null}
  </View>;
}
