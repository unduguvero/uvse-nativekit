import React, { useMemo } from "react";
import { Pressable, View, useWindowDimensions, type ViewStyle } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { ArrowRight, ArrowUpRight, CalendarClock, CheckCircle2, UsersRound } from "lucide-react-native";
import { useNativeKitTheme, useNativeKitMode, mixHex, readableTextColor, NKText } from "@uvse/nativekit";
import { Box } from "@uvse/nativekit/ui/box";
import { Card as GluestackCard } from "@uvse/nativekit/ui/card";
import { Button as GluestackButton, ButtonText } from "@uvse/nativekit/ui/button";
import { Text as GluestackText } from "@uvse/nativekit/ui/text";

/** Topographic contour backdrop, drawn from local path geometry (not a remote image). */
function contour(cx: number, cy: number, radius: number, phase: number) {
  const points: string[] = [];
  for (let i = 0; i <= 120; i += 1) {
    const a = (i / 120) * Math.PI * 2;
    const deformation = 1 + 0.11 * Math.sin(5 * a + phase)
      + 0.08 * Math.cos(3 * a - phase) + 0.045 * Math.sin(11 * a + phase / 2);
    const x = cx + radius * deformation * Math.cos(a) * 1.74;
    const y = cy + radius * deformation * Math.sin(a) * 0.72;
    points.push((i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1));
  }
  return points.join(" ") + " Z";
}
const contours = Array.from({ length: 48 }, (_, i) => {
  const row = Math.floor(i / 16);
  const n = i % 16;
  return contour(148 + row * 393, row % 2 === 0 ? 45 : 190,
    18 + n * 16, row * 1.7 + n * .11);
});

function HeroGraphic({ start, middle, end, contourColor }: {
  start: string; middle: string; end: string; contourColor: string;
}) {
  return <Svg width="100%" height="100%" preserveAspectRatio="xMidYMid slice"
    viewBox="0 0 1120 250" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
    pointerEvents="none">
    <Defs>
      <LinearGradient id="uvse-overview-hero" x1="0" y1="0" x2="100%" y2="35%">
        <Stop offset="0" stopColor={start} />
        <Stop offset="54%" stopColor={middle} />
        <Stop offset="1" stopColor={end} />
      </LinearGradient>
    </Defs>
    <Rect width="1120" height="250" fill="url(#uvse-overview-hero)" />
    {contours.map((d, i) => <Path key={i} d={d}
      stroke={contourColor} strokeWidth={i % 3 === 0 ? 1.7 : 1.05}
      opacity={i % 4 === 0 ? .26 : .16} fill="none" />)}
    <Circle cx="1070" cy="36" r="89" opacity={0.06} fill="#FFFFFF" />
  </Svg>;
}

export function ReferenceHero({ onExplore }: { onExplore: () => void }) {
  const { width } = useWindowDimensions();
  const t = useNativeKitTheme();
  const dark = useNativeKitMode() === "dark";
  const heroStart = dark ? mixHex(t.colors.canvas, t.colors.primary, 0.30)
    : mixHex(t.colors.foreground, t.colors.primary, 0.58);
  const heroMiddle = mixHex(heroStart, t.colors.focus, 0.18);
  const heroEnd = mixHex(heroStart, t.colors.focus, 0.22);
  const expanded = width >= 1020;
  return <Box className="relative overflow-hidden rounded-2xl" style={{ minHeight: expanded ? 195 : 208 }}>
    <HeroGraphic start={heroStart} middle={heroMiddle}
      end={heroEnd} contourColor={readableTextColor(heroStart)} />
    <View style={{ minHeight: expanded ? 195 : 208, padding: expanded ? 25 : 20,
      flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
      <View style={{ flex: 1, gap: 10, maxWidth: 610 }}>
        <GluestackText className="text-[10px] tracking-[2px] font-extrabold uppercase"
          style={{ color: "#FFFFFF" }}>
          TODAY'S COMMUNITY WORKSPACE
        </GluestackText>
        <NKText variant="title" style={{ color: "#FFFFFF", fontSize: expanded ? 27 : 22,
          lineHeight: expanded ? 34 : 28, letterSpacing: -.65 }}>
          Every group, one clear view.
        </NKText>
        <NKText style={{ color: "#E3F3FD", fontSize: 12.5, lineHeight: 18.5 }}>
          Groups, people and financial workflows stay connected across your community.
        </NKText>
        <GluestackButton onPress={onExplore} variant="outline" size="sm"
          className="mt-2 self-start border-0 rounded-xl min-h-11 px-4"
          style={{ backgroundColor: t.colors.foreground }}>
          <ButtonText className="text-xs font-bold" style={{ color: t.colors.canvas }}>Explore communities</ButtonText>
        </GluestackButton>
      </View>
      {expanded ? <View style={{ alignItems: "flex-end", gap: 7, paddingLeft: 25,
        borderLeftWidth: 1, borderColor: "#FFFFFF44" }}>
        <NKText variant="display" style={{ color: "#FFFFFF", fontSize: 40 }}>04</NKText>
        <NKText variant="caption" style={{ color: "#DAF4FB" }}>Active sample groups</NKText>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <View style={{ width: 7, height: 7, backgroundColor: "#C3F2DB", borderRadius: 50 }} />
          <NKText variant="caption" style={{ color: "#F0FDFF" }}>Preview environment</NKText>
        </View>
      </View> : null}
    </View>
  </Box>;
}

export function ReferenceMetric({ label, value, detail, icon: Icon, tone, width }: {
  label: string; value: string; detail: string; icon: typeof UsersRound;
  tone: string; width: "22%" | "46%";
}) {
  const t = useNativeKitTheme();
  return <GluestackCard className="bg-card border-border rounded-2xl p-4 gap-3"
    style={{ width, minWidth: 150, flexGrow: 1, minHeight: 143,
      shadowColor: t.colors.foreground, shadowOpacity: .055, shadowRadius: 15,
      shadowOffset: { width: 0, height: 5 }, elevation: 2 }}>
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
      <NKText variant="caption" tone="muted" style={{ fontSize: 11 }}>{label}</NKText>
      <View style={{ width: 33, height: 33, backgroundColor: t.colors.secondary,
        borderRadius: 10, alignItems: "center", justifyContent: "center" }}>
        <Icon size={17} color={t.colors.primary} />
      </View>
    </View>
    <NKText variant="numeric" style={{ fontSize: 25, lineHeight: 32, letterSpacing: -.7 }}>
      {value}
    </NKText>
    <View style={{ flexDirection: "row", gap: 5, alignItems: "center", flexWrap: "wrap" }}>
      <View style={{ backgroundColor: tone + "18", paddingVertical: 4,
        paddingHorizontal: 7, borderRadius: 6 }}>
        <NKText variant="caption" style={{ color: tone, fontWeight: "700", fontSize: 10 }}>●</NKText>
      </View>
      <NKText variant="caption" tone="muted" style={{ fontSize: 10 }}>{detail}</NKText>
    </View>
  </GluestackCard>;
}

export function ReferencePageIntro({ label, title, subtitle, onAction, actionLabel }: {
  label: string; title: string; subtitle: string; onAction: () => void; actionLabel: string;
}) {
  const t = useNativeKitTheme();
  const { width } = useWindowDimensions();
  return <View style={{ gap: 12, paddingBottom: 3 }}>
    <View style={{ flexDirection: width > 920 ? "row" : "column",
      gap: 13, alignItems: width > 920 ? "flex-end" : "flex-start" }}>
      <View style={{ flex: 1, gap: 6 }}>
        <NKText variant="caption" style={{ color: t.colors.primary,
          fontSize: 10, fontWeight: "800", letterSpacing: 1.5 }}>{label}</NKText>
        <NKText variant="title" style={{ fontSize: width > 920 ? 29 : 24,
          fontWeight: "800", lineHeight: width > 920 ? 36 : 31, letterSpacing: -.8 }}>
          {title}
        </NKText>
        <NKText tone="muted" style={{ fontSize: 13 }}>{subtitle}</NKText>
      </View>
      <GluestackButton onPress={onAction} variant="default" size="sm"
        className="bg-primary rounded-xl px-4 min-h-10 self-start">
        <ButtonText className="text-primary-foreground font-bold text-xs">{actionLabel}</ButtonText>
      </GluestackButton>
    </View>
  </View>;
}
