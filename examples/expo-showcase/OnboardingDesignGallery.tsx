import React, { useState } from "react";
import { Pressable, View } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { ArrowLeft, ArrowRight, ShoppingBag, TrendingUp, Truck } from "lucide-react-native";
import { NKText, mixHex, readableTextColor, useNativeKitMode, useNativeKitTheme } from "@uvse/nativekit";
import { GradientBackground } from "@uvse/nativekit-charts";

const slides = [
  { id: "people", title: "Everything your group needs",
    detail: "Manage communities and people in one calm, accessible place.", icon: ShoppingBag },
  { id: "growth", title: "Grow together, every day",
    detail: "Organize work and keep up with membership progress.", icon: TrendingUp },
  { id: "activity", title: "Keep everyone connected",
    detail: "Bring participation, reports and requests into one shared view.", icon: Truck },
] as const;

function WalletArtwork({ start, end, accent, light }: {
  start: string; end: string; accent: string; light: string;
}) {
  return <Svg width="100%" height={250} viewBox="0 0 340 250">
    <Defs>
      <LinearGradient id="uvse-onboard-wallet" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0" stopColor={start} /><Stop offset="1" stopColor={end} />
      </LinearGradient>
    </Defs>
    <Circle cx={168} cy={128} r={106} fill={light} opacity={0.14} />
    <Path d="M34 217 Q161 270 303 191" stroke={light}
      strokeWidth={9} fill="none" opacity={0.25} />
    <Rect x={99} y={28} width={148} height={111} rx={16}
      fill={light} rotation={-18} origin="170,80" />
    <Rect x={117} y={44} width={136} height={82} rx={12}
      fill={accent} rotation={-18} origin="170,80" />
    <Rect x={63} y={89} width={223} height={131} rx={26}
      fill="url(#uvse-onboard-wallet)" stroke={light} strokeWidth={4} />
    <Rect x={205} y={138} width={90} height={49} rx={16}
      fill={end} stroke={light} strokeWidth={2} />
    <Circle cx={256} cy={164} r={7} fill={accent} />
  </Svg>;
}

/** Presentation-only onboarding. All screens respond to the active palette. */
export function OnboardingDesignGallery({ onPreview }: { onPreview: (s: string) => void }) {
  const t = useNativeKitTheme();
  const dark = useNativeKitMode() === "dark";
  const [step, setStep] = useState(-1);
  const slide = step < 0 ? undefined : slides[step];
  const c = t.colors;
  const heroStart = dark ? mixHex(c.canvas, c.primary, 0.28)
    : mixHex(c.foreground, c.primary, 0.55);
  const heroEnd = mixHex(heroStart, c.focus, 0.24);
  const heroText = readableTextColor(heroStart);
  const slideColors = dark ? [
    mixHex(c.surface, c.secondary, 0.34),
    mixHex(c.raised, c.canvas, 0.44),
    mixHex(c.secondary, c.inset, 0.38),
  ] : [
    mixHex(c.canvas, c.secondary, 0.48),
    mixHex(c.surface, c.inset, 0.70),
    mixHex(c.canvas, c.raised, 0.62),
  ];
  const slideColor = slideColors[Math.max(0, step)] ?? c.canvas;
  const slideInk = readableTextColor(slideColor);
  const slideMuted = mixHex(slideInk, slideColor, 0.22);
  const ringColor = mixHex(slideColor, c.primary, dark ? 0.52 : 0.42);
  const ringInk = readableTextColor(ringColor);

  return <View style={{ borderRadius: 28, overflow: "hidden", minHeight: 620,
    borderWidth: 1, borderColor: c.border }}>
    {step < 0 ? <GradientBackground colors={[heroStart, heroEnd]}
      style={{ minHeight: 620, padding: 24, justifyContent: "space-between", gap: 22 }}>
      <View style={{ gap: 22 }}>
        <NKText variant="label" style={{ color: heroText, letterSpacing: 2 }}>UNDUGU VERO</NKText>
        <View style={{ gap: 15, paddingTop: 38 }}>
          <NKText variant="display" style={{ color: heroText, fontSize: 36, lineHeight: 43 }}>
            {"Your Community.\nBetter Days."}
          </NKText>
          <NKText style={{ color: heroText, fontSize: 15, lineHeight: 23 }}>
            Organize, connect and grow together — all in one welcoming place.
          </NKText>
        </View>
        <WalletArtwork start={mixHex(heroStart, c.primary, 0.4)} end={heroStart}
          accent={c.focus} light={heroText} />
      </View>
      <Pressable onPress={() => setStep(0)} accessibilityRole="button"
        accessibilityLabel="Get started" style={{ borderRadius: 18, minHeight: 55,
          backgroundColor: heroText, alignItems: "center",
          justifyContent: "center", flexDirection: "row", gap: 10 }}>
        <NKText variant="label" style={{ color: heroStart }}>Get Started</NKText>
        <ArrowRight size={19} color={heroStart} />
      </Pressable>
    </GradientBackground> : <View style={{ flex: 1, minHeight: 620,
      padding: 23, backgroundColor: slideColor, justifyContent: "space-between" }}>
      <View style={{ gap: 15 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <NKText variant="numeric" style={{ color: slideInk }}>
            0{step + 1} / 03
          </NKText>
          <Pressable accessibilityRole="button" accessibilityLabel="Skip onboarding"
            onPress={() => { setStep(-1); onPreview("Onboarding skipped"); }}
            style={{ minHeight: 44, justifyContent: "center" }}>
            <NKText variant="label" style={{ color: slideInk }}>Skip</NKText>
          </Pressable>
        </View>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {slides.map((item, index) => <View key={item.id} style={{ flex: 1,
            height: 4, borderRadius: 2,
            backgroundColor: index <= step ? slideInk : mixHex(slideColor, slideInk, 0.20) }} />)}
        </View>
      </View>
      <View style={{ alignItems: "center", gap: 26 }}>
        <View style={{ width: 240, height: 240, borderRadius: 120,
          backgroundColor: ringColor, alignItems: "center", justifyContent: "center" }}>
          {slide ? <slide.icon size={112} strokeWidth={1.4} color={ringInk} /> : null}
        </View>
        <View style={{ gap: 14, alignSelf: "stretch" }}>
          <NKText variant="display" style={{ color: slideInk, fontSize: 32, lineHeight: 38 }}>
            {slide?.title}
          </NKText>
          <NKText style={{ color: slideMuted, fontSize: 15, lineHeight: 23 }}>
            {slide?.detail}
          </NKText>
        </View>
      </View>
      <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
        <Pressable onPress={() => setStep(current => Math.max(-1, current - 1))}
          accessibilityRole="button" accessibilityLabel="Previous screen"
          style={{ minWidth: 54, minHeight: 54, borderRadius: 27,
            backgroundColor: c.primary, justifyContent: "center", alignItems: "center" }}>
          <ArrowLeft color={c.onPrimary} size={24} />
        </Pressable>
        <Pressable accessibilityRole="button"
          accessibilityLabel={step === 2 ? "Finish onboarding" : "Next screen"}
          onPress={() => step === 2 ? (setStep(-1), onPreview("Onboarding completed")) : setStep(step + 1)}
          style={{ minHeight: 54, paddingHorizontal: 20, borderRadius: 27,
            backgroundColor: c.primary, flexDirection: "row", alignItems: "center", gap: 10 }}>
          <NKText variant="label" style={{ color: c.onPrimary }}>
            {step === 2 ? "Get started" : "Next"}
          </NKText>
          <ArrowRight size={23} color={c.onPrimary} />
        </Pressable>
      </View>
    </View>}
  </View>;
}
