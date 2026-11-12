import React from "react";
import { View } from "react-native";
import { Badge as GBadge, BadgeText as GBadgeText } from "../../ui/badge";
import { Progress as GProgress, ProgressFilledTrack } from "../../ui/progress";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText } from "../layouts/surface";
import {
  componentSizes, type ComponentDensity, type ComponentSize,
  type ComponentShape, type ComponentTone, densityScale,
} from "../../theme/variant-contract";

export type BadgeVariant = "soft" | "solid" | "outline" | "subtle";
export type BadgeTone = ComponentTone | "muted";
export function StatusBadge({ label, tone = "info", variant = "soft",
  size = "sm", shape = "pill", density = "comfortable", showDot = true,
  leading, trailing,
}: {
  label:string; tone?:BadgeTone; variant?:BadgeVariant;
  size?:ComponentSize; shape?:ComponentShape; density?:ComponentDensity;
  showDot?:boolean; leading?:React.ReactNode; trailing?:React.ReactNode;
}) {
  const t=useNativeKitTheme();
  const active=tone==="muted" ? t.colors.muted
    : tone==="neutral" ? t.colors.foreground : t.colors[tone];
  const background=variant==="solid" ? (tone==="muted"||tone==="neutral" ? t.colors.secondary : active)
    : variant==="soft" ? t.colors.inset : "transparent";
  const textColor=variant==="solid" ? (
    tone==="muted" || tone==="neutral" ? t.colors.onSecondary : t.colors.onPrimary
  ) : active;
  const radius=shape==="square"?0:shape==="pill"?t.radius.full:t.radius.sm;
  const height=size==="xs"?24:size==="sm"?28:size==="md"?32:size==="lg"?38:44;
  return <GBadge accessible accessibilityRole="text" accessibilityLabel={label}
    style={{alignSelf:"flex-start",flexDirection:"row",alignItems:"center",
      paddingHorizontal:Math.round(t.spacing.sm*densityScale[density]),
      paddingVertical:Math.max(2,Math.round(t.spacing.xs*densityScale[density])),
      minHeight:height,gap:6,
      borderWidth:variant==="outline"?1:variant==="subtle"?0:1,
      borderColor:variant==="outline"?active:variant==="soft"?t.colors.border:"transparent",
      backgroundColor:background,borderRadius:radius}}>
    {leading}
    {showDot ? <View style={{width:7,height:7,borderRadius:4,
      backgroundColor:textColor}} /> : null}
    <GBadgeText style={{color:textColor}}>{label}</GBadgeText>
    {trailing}
  </GBadge>;
}
export type ProgressBarSize = "sm" | "md" | "lg";
export function ProgressBar({
  value, max = 100, label, showValue = false,
  size = "md", tone = "primary", shape = "pill",
  trackColor,
}: {
  value:number; max?:number; label?:string; showValue?:boolean;
  size?:ProgressBarSize; tone?:ComponentTone; shape?:ComponentShape;
  trackColor?:string;
}) {
  const t=useNativeKitTheme();
  const ratio=max>0&&Number.isFinite(value) ? Math.max(0,Math.min(1,value/max)) : 0;
  const percent=Math.round(ratio*100);
  const active=tone==="neutral"?t.colors.muted:t.colors[tone];
  const height=size==="sm"?4:size==="lg"?12:8;
  const radius=shape==="square"?0:shape==="pill"?t.radius.full:t.radius.sm;
  return <View style={{gap:t.spacing.sm}}>
    {label||showValue?<View style={{flexDirection:"row",justifyContent:"space-between"}}>
      <NKText variant="caption">{label??"Progress"}</NKText>
      {showValue?<NKText variant="caption" tone="muted">{percent}%</NKText>:null}
    </View>:null}
    <GProgress value={percent} accessible accessibilityRole="progressbar" accessibilityLabel={label??"Progress"}
      accessibilityValue={{min:0,max:100,now:percent}}
      style={{height,backgroundColor:trackColor??t.colors.inset,
        borderRadius:radius,overflow:"hidden"}}>
      <ProgressFilledTrack style={{height:"100%",backgroundColor:active,borderRadius:radius}} />
    </GProgress>
  </View>;
}
