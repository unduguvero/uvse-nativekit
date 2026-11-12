import React, { useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { ArrowUpRight } from "lucide-react-native";
import { Card, NKText, Tabs } from "@uvse/nativekit";
import { BarChart } from "@uvse/nativekit-charts";
const segments = [
  { label: "Active", value: 46, color: "#113F32" },
  { label: "Participating", value: 28, color: "#479679" },
  { label: "Invited", value: 17, color: "#A8C9B5" },
  { label: "Other", value: 9, color: "#DCE9DD" },
] as const;
const trend = [
  { label: "May", value: 59 }, { label: "Jun", value: 68 },
  { label: "Jul", value: 63 }, { label: "Aug", value: 74 },
  { label: "Sep", value: 70 }, { label: "Oct", value: 84 },
];
function ParticipationRing() {
  const size = 184, r = 75, circumference = 2 * Math.PI * r;
  let offset = 0;
  return <View style={{ width: size, height: size, justifyContent: "center",
    alignItems: "center" }}>
    <Svg width={size} height={size} viewBox="0 0 184 184"
      accessible accessibilityRole="image"
      accessibilityLabel="Member participation, illustrative total 325 members">
      <Circle cx={92} cy={92} r={r} stroke="#EDF3ED" strokeWidth={20} fill="none" />
      {segments.map(segment => {
        const length = circumference * segment.value / 100;
        const start = offset; offset += length;
        const visibleLength = Math.max(0, length - 4);
        return <Circle key={segment.label} cx={92} cy={92} r={r} stroke={segment.color}
          strokeWidth={20} fill="none" rotation={-90} origin="92,92"
          strokeDasharray={[visibleLength, circumference - visibleLength]}
          strokeDashoffset={-start} />;
      })}
    </Svg>
    <View pointerEvents="none" style={{ position: "absolute", alignItems: "center" }}>
      <NKText variant="numeric" style={{ color: "#143E34", fontSize: 30 }}>325</NKText>
      <NKText variant="caption" style={{ color: "#4D655D" }}>Members</NKText>
    </View>
  </View>;
}
/** Editorial data-visualisation study. All figures are intentionally synthetic. */
export function AnalyticsDesignCard() {
  const [filter, setFilter] = useState("members");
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
    <Tabs value={filter} onChange={setFilter} variant="capsule" items={[
      { key: "members", label: "Members" },
      { key: "groups", label: "Groups" },
      { key: "activity", label: "Activity" },
      { key: "trends", label: "Trends" },
    ]} />
    <View style={{ backgroundColor: "#F6FAF7", borderRadius: 18, padding: 17, gap: 17 }}>
      <View style={{ gap: 2 }}>
        <NKText variant="label" style={{ color: "#183F35" }}>
          {filter === "members" ? "Member participation" : "Community engagement"}
        </NKText>
        <NKText variant="caption" style={{ color: "#587366" }}>Current sample period</NKText>
      </View>
      <View style={{ alignItems: "center", gap: 13 }}>
        <ParticipationRing />
        <View style={{ width: "100%", flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
          {segments.map(part => <View key={part.label} style={{
            width: "46%", flexGrow: 1, flexDirection: "row", alignItems: "center", gap: 7 }}>
            <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: part.color }} />
            <NKText variant="caption" style={{ flex: 1, color: "#284B3F" }}>
              {part.label}
            </NKText>
            <NKText variant="numeric" style={{ color: "#284B3F", fontSize: 11 }}>
              {part.value}%
            </NKText>
          </View>)}
        </View>
      </View>
    </View>
    <View style={{ borderRadius: 14, backgroundColor: "#EDF5E9",
      padding: 12, flexDirection: "row", alignItems: "center", gap: 10 }}>
      <ArrowUpRight size={22} color="#28694B" />
      <View style={{ flex: 1, gap: 2 }}>
        <NKText variant="label" style={{ color: "#28583E" }}>Participation is up 12%</NKText>
        <NKText variant="caption" style={{ color: "#52725D" }}>
          Illustrative comparison with the previous period
        </NKText>
      </View>
    </View>
    <View style={{ gap: 8 }}>
      <NKText variant="heading" style={{ fontSize: 18 }}>Participation trend</NKText>
      <View onLayout={onLayout} style={{ alignItems: "center", width: "100%" }}>
        <BarChart title="Monthly participation" data={trend}
          width={Math.max(160, Math.min(chartWidth, 530))} height={155} color="#277253" />
      </View>
      <NKText variant="caption" tone="muted">May–October · synthetic values</NKText>
    </View>
  </Card>;
}
