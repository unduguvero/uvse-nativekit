import React, { useState } from "react";
import { Pressable, View } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { ArrowLeft, ArrowRight, ShoppingBag, TrendingUp, Truck } from "lucide-react-native";
import { NKText } from "@uvse/nativekit";
import { GradientBackground } from "@uvse/nativekit-charts";
const slides = [
  { id: "people", title: "Everything your group needs", detail: "Manage communities and people in one calm, accessible place.",
    color: "#F5D1A0", ring: "#CB834C", icon: ShoppingBag },
  { id: "growth", title: "Grow together, every day", detail: "Organize work and keep up with membership progress.",
    color: "#A8DAD6", ring: "#73B4A8", icon: TrendingUp },
  { id: "activity", title: "Keep everyone connected", detail: "Bring participation, reports and requests into one shared view.",
    color: "#E6D8C8", ring: "#BAA793", icon: Truck },
] as const;
function WalletArtwork() {
  return <Svg width="100%" height={250} viewBox="0 0 340 250">
    <Defs><LinearGradient id="uvse-onboard-wallet" x1="0" y1="0" x2="1" y2="1">
      <Stop offset="0" stopColor="#2A6651" /><Stop offset="1" stopColor="#09291F" />
    </LinearGradient></Defs>
    <Circle cx={168} cy={128} r={106} fill="#CBE9D4" opacity={0.15} />
    <Path d="M34 217 Q161 270 303 191" stroke="#9CC5AE" strokeWidth={9}
      fill="none" opacity={0.22} />
    <Rect x={99} y={28} width={148} height={111} rx={16} fill="#D4D9CA"
      rotation={-18} origin="170,80" />
    <Rect x={117} y={44} width={136} height={82} rx={12} fill="#4D8072"
      rotation={-18} origin="170,80" />
    <Rect x={63} y={89} width={223} height={131} rx={26}
      fill="url(#uvse-onboard-wallet)" stroke="#478671" strokeWidth={4} />
    <Rect x={205} y={138} width={90} height={49} rx={16}
      fill="#194334" stroke="#6D9A85" strokeWidth={2} />
    <Circle cx={256} cy={164} r={7} fill="#D3B77B" />
  </Svg>;
}
/** Interactive visual reference; no navigation state or onboarding is saved. */
export function OnboardingDesignGallery({ onPreview }: { onPreview: (s: string) => void }) {
  const [step, setStep] = useState(-1);
  const slide = step < 0 ? undefined : slides[step];
  return <View style={{ borderRadius: 28, overflow: "hidden", minHeight: 620 }}>
    {step < 0 ? <GradientBackground colors={["#0D382B", "#184E3C"]}
      style={{ minHeight: 620, padding: 24, justifyContent: "space-between", gap: 22 }}>
      <View style={{ gap: 22 }}>
        <NKText variant="label" style={{ color: "#D3EBDC", letterSpacing: 2 }}>UNDUGU VERO</NKText>
        <View style={{ gap: 15, paddingTop: 38 }}>
          <NKText variant="display" style={{ color: "#FFFFFF", fontSize: 36, lineHeight: 43 }}>
            {"Your Community.\nBetter Days."}
          </NKText>
          <NKText style={{ color: "#E5F3EA", fontSize: 15, lineHeight: 23 }}>
            Organize, connect and grow together — all in one welcoming place.
          </NKText>
        </View>
        <WalletArtwork />
      </View>
      <Pressable onPress={() => setStep(0)} accessibilityRole="button"
        accessibilityLabel="Get started" style={{ borderRadius: 18, minHeight: 55,
          backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center",
          flexDirection: "row", gap: 10 }}>
        <NKText variant="label" style={{ color: "#143D31" }}>Get Started</NKText>
        <ArrowRight size={19} color="#143D31" />
      </Pressable>
    </GradientBackground> : <View style={{ flex: 1, minHeight: 620,
      padding: 23, backgroundColor: slide?.color, justifyContent: "space-between" }}>
      <View style={{ gap: 15 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <NKText variant="label" style={{ color: "#1C2524" }}>0{step + 1} / 03</NKText>
          <Pressable accessibilityRole="button" accessibilityLabel="Skip onboarding"
            onPress={() => { setStep(-1); onPreview("Onboarding skipped"); }}
            style={{ minHeight: 44, justifyContent: "center" }}>
            <NKText variant="label" style={{ color: "#1C2524" }}>Skip</NKText>
          </Pressable>
        </View>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {slides.map((item, index) => <View key={item.id} style={{ flex: 1,
            height: 4, borderRadius: 2, backgroundColor: index <= step ? "#1C2927" : "#FFFFFF80" }} />)}
        </View>
      </View>
      <View style={{ alignItems: "center", gap: 26 }}>
        <View style={{ width: 240, height: 240, borderRadius: 120,
          backgroundColor: slide?.ring, alignItems: "center", justifyContent: "center" }}>
          {slide ? <slide.icon size={112} strokeWidth={1.4} color="#193D35" /> : null}
        </View>
        <View style={{ gap: 14, alignSelf: "stretch" }}>
          <NKText variant="display" style={{ color: "#1C2524", fontSize: 32, lineHeight: 38 }}>
            {slide?.title}
          </NKText>
          <NKText style={{ color: "#2B3835", fontSize: 15, lineHeight: 23 }}>
            {slide?.detail}
          </NKText>
        </View>
      </View>
      <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
        <Pressable onPress={() => setStep(current => Math.max(-1, current - 1))}
          accessibilityRole="button" accessibilityLabel="Previous screen"
          style={{ minWidth: 54, minHeight: 54, borderRadius: 27,
            backgroundColor: "#1C4035", justifyContent: "center", alignItems: "center" }}>
          <ArrowLeft color="#FFFFFF" size={24} />
        </Pressable>
        <Pressable accessibilityRole="button"
          accessibilityLabel={step === 2 ? "Finish onboarding" : "Next screen"}
          onPress={() => step === 2 ? (setStep(-1), onPreview("Onboarding completed")) : setStep(step + 1)}
          style={{ minHeight: 54, paddingHorizontal: 20, borderRadius: 27,
            backgroundColor: "#1C4035", flexDirection: "row", alignItems: "center", gap: 10 }}>
          <NKText variant="label" style={{ color: "#FFFFFF" }}>{step === 2 ? "Get started" : "Next"}</NKText>
          <ArrowRight size={23} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>}
  </View>;
}
