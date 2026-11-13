import React, { useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { ArrowUpRight } from "lucide-react-native";
import { Card, NKText, Tabs, useNativeKitTheme, mixHex } from "@uvse/nativekit";
import { BarChart } from "@uvse/nativekit-charts";
type PanelKey = "members" | "groups" | "activity" | "trends";
type Segment = { label: string; value: number };
type Point = { label: string; value: number };
interface AnalyticsPanel {
  title: string; total: string; unit: string; detail: string;
  insight: string; trendTitle: string;
  segments: readonly Segment[]; trend: readonly Point[];
}
const panels: Record<PanelKey, AnalyticsPanel> = {
  members: {
    title: "Member participation", total: "325", unit: "Members",
    detail: "Current sample period", insight: "Active membership is up 12%",
    trendTitle: "Monthly membership",
    segments: [
      { label: "Active", value: 46 },
      { label: "Participating", value: 28 },
      { label: "Invited", value: 17 },
      { label: "Other", value: 9 },
    ],
    trend: [
      { label: "May", value: 59 }, { label: "Jun", value: 68 },
      { label: "Jul", value: 63 }, { label: "Aug", value: 74 },
      { label: "Sep", value: 70 }, { label: "Oct", value: 84 },
    ],
  },
  groups: {
    title: "Group engagement", total: "04", unit: "Groups",
    detail: "Sample groups, not live statistics",
    insight: "Three groups have scheduled activities this period",
    trendTitle: "Active group sessions",
    segments: [
      { label: "Active", value: 50 },
      { label: "Growing", value: 25 },
      { label: "Forming", value: 25 },
    ],
    trend: [
      { label: "May", value: 3 }, { label: "Jun", value: 4 },
      { label: "Jul", value: 4 }, { label: "Aug", value: 5 },
      { label: "Sep", value: 5 }, { label: "Oct", value: 6 },
    ],
  },
  activity: {
    title: "Community activity", total: "86", unit: "Events",
    detail: "Demonstration activity breakdown",
    insight: "Most activity relates to member gatherings",
    trendTitle: "Recorded sample events",
    segments: [
      { label: "Meetings", value: 52 },
      { label: "Projects", value: 27 },
      { label: "Training", value: 14 },
      { label: "Other", value: 7 },
    ],
    trend: [
      { label: "May", value: 9 }, { label: "Jun", value: 14 },
      { label: "Jul", value: 12 }, { label: "Aug", value: 16 },
      { label: "Sep", value: 18 }, { label: "Oct", value: 17 },
    ],
  },
  trends: {
    title: "Growth trends", total: "12%", unit: "Growth",
    detail: "Illustrative change versus prior period",
    insight: "Sample growth is positive across the period",
    trendTitle: "Monthly growth index",
    segments: [
      { label: "Membership", value: 38 },
      { label: "Participation", value: 32 },
      { label: "Programs", value: 20 },
      { label: "Other", value: 10 },
    ],
    trend: [
      { label: "May", value: 70 }, { label: "Jun", value: 74 },
      { label: "Jul", value: 77 }, { label: "Aug", value: 80 },
      { label: "Sep", value: 86 }, { label: "Oct", value: 92 },
    ],
  },
};
function ParticipationRing({ panel, colors }: { panel: AnalyticsPanel; colors: readonly string[] }) {
  const t = useNativeKitTheme();
  const size = 184, r = 75, circumference = 2 * Math.PI * r;
  let offset = 0;
  return <View style={{ width: size, height: size, justifyContent: "center",
    alignItems: "center" }}>
    <Svg width={size} height={size} viewBox="0 0 184 184"
      accessible accessibilityRole="image"
      accessibilityLabel={panel.title + ", illustrative " + panel.total + " " + panel.unit}>
      <Circle cx={92} cy={92} r={r} stroke={t.colors.border} strokeWidth={20} fill="none" />
      {panel.segments.map((segment, index) => {
        const length = circumference * segment.value / 100;
        const start = offset; offset += length;
        const visibleLength = Math.max(0, length - 4);
        return <Circle key={segment.label} cx={92} cy={92} r={r} stroke={colors[index] ?? t.colors.borderStrong}
          strokeWidth={20} fill="none" rotation={-90} origin="92,92"
          strokeDasharray={[visibleLength, circumference - visibleLength]}
          strokeDashoffset={-start} />;
      })}
    </Svg>
    <View pointerEvents="none" style={{ position: "absolute", alignItems: "center" }}>
      <NKText variant="numeric" style={{ color: t.colors.foreground, fontSize: 30 }}>{panel.total}</NKText>
      <NKText variant="caption" style={{ color: t.colors.muted }}>{panel.unit}</NKText>
    </View>
  </View>;
}
/** Editorial data-visualisation study. All figures are intentionally synthetic. */
export function AnalyticsDesignCard() {
  const t = useNativeKitTheme();
  // Distinct green, gold, blue and teal. Legends also show explicit values.
  // Semantic colors keep all selectable palettes theme-aware.
  const colors = [
    t.colors.primary,
    t.colors.accent,
    t.colors.info,
    mixHex(t.colors.info, t.colors.success, 0.55),
  ];
  const [filter, setFilter] = useState<PanelKey>("members");
  const panel = panels[filter];
  const [chartWidth, setChartWidth] = useState(280);
  const onLayout = (event: LayoutChangeEvent) => {
    const next = event.nativeEvent.layout.width;
    setChartWidth(previous => Math.abs(previous - next) > 1 ? next : previous);
  };
  return <Card variant="outlined" style={{ borderRadius: 23, gap: 17 }}>
    <View style={{ gap: 5 }}>
      <NKText variant="heading">Community analytics</NKText>
      <NKText tone="muted" variant="caption">Illustrative figures — no backend connected</NKText>
    </View>
    <Tabs value={filter} onChange={value => {
      if (value in panels) setFilter(value as PanelKey);
    }} variant="capsule" items={[
      { key: "members", label: "Members" },
      { key: "groups", label: "Groups" },
      { key: "activity", label: "Activity" },
      { key: "trends", label: "Trends" },
    ]} />
    <View style={{ backgroundColor: t.colors.inset, borderRadius: 18, padding: 17, gap: 17 }}>
      <View style={{ gap: 2 }}>
        <NKText variant="label" style={{ color: t.colors.foreground }}>
          {panel.title}
        </NKText>
        <NKText variant="caption" style={{ color: t.colors.muted }}>{panel.detail}</NKText>
      </View>
      <View style={{ alignItems: "center", gap: 13 }}>
        <ParticipationRing panel={panel} colors={colors} />
        <View style={{ width: "100%", flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
          {panel.segments.map((part, index) => <View key={part.label} style={{
            width: "46%", flexGrow: 1, flexDirection: "row", alignItems: "center", gap: 7 }}>
            <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: colors[index] ?? t.colors.borderStrong }} />
            <NKText variant="caption" style={{ flex: 1, color: t.colors.foreground }}>
              {part.label}
            </NKText>
            <NKText variant="numeric" style={{ color: t.colors.foreground, fontSize: 11 }}>
              {part.value}%
            </NKText>
          </View>)}
        </View>
      </View>
    </View>
    <View style={{ borderRadius: 14, backgroundColor: t.colors.secondary,
      padding: 12, flexDirection: "row", alignItems: "center", gap: 10 }}>
      <ArrowUpRight size={22} color={t.colors.primary} />
      <View style={{ flex: 1, gap: 2 }}>
        <NKText variant="label" style={{ color: t.colors.onSecondary }}>{panel.insight}</NKText>
        <NKText variant="caption" style={{ color: t.colors.onSecondary }}>
          Illustrative comparison with the previous period
        </NKText>
      </View>
    </View>
    <View style={{ gap: 8 }}>
      <NKText variant="heading" style={{ fontSize: 18 }}>{panel.trendTitle}</NKText>
      <View onLayout={onLayout} style={{ alignItems: "center", width: "100%" }}>
        <BarChart title={panel.trendTitle} data={panel.trend}
          width={Math.max(160, Math.min(chartWidth, 530))} height={155} color={t.colors.primary} />
      </View>
      <NKText variant="caption" tone="muted">May–October · synthetic values</NKText>
    </View>
  </Card>;
}
