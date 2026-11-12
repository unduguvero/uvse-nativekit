import React from "react";
import { View } from "react-native";
import { Card, NKText, SlideIn } from "@uvse/nativekit";
import { BarChart, ChartLegend, ChartTooltip, DonutChart, GradientBackground, GradientBorder,
  GradientButton, IllustrationFrame, LineChart, ProgressRing } from "@uvse/nativekit-charts";
const demo = [
  { label: "Mon", value: 10 }, { label: "Tue", value: 19 },
  { label: "Wed", value: 13 }, { label: "Thu", value: 28 },
];
export function GraphicsGallery() {
  return <View style={{ gap: 20 }}>
    <GradientBackground style={{ minHeight: 148, padding: 24, justifyContent: "center" }}>
      <NKText variant="heading" style={{ color: "#FFFFFF" }}>Rich graphics</NKText>
      <NKText style={{ color: "#FFFFFF" }}>Gradients, SVG and chart rendering in a native UI.</NKText>
    </GradientBackground>
    <SlideIn><Card>
      <LineChart title="Example line chart" data={demo} />
    </Card></SlideIn>
    <Card><BarChart title="Example bar chart" data={demo} /></Card>
    <Card><DonutChart title="Example share" data={demo} /></Card>
    <GradientBorder><NKText variant="label">Subtle gradient border</NKText></GradientBorder>
    <ProgressRing value={64} label="Example completion" />
    <ChartLegend items={[{ id: "a", label: "Received", value: "56", color: "#205B9B" },
      { id: "b", label: "Pending", value: "14", color: "#137A55" }]} />
    <ChartTooltip label="Illustrative amount" value="KES 2,450" detail="Example data" />
    <GradientButton title="Gradient action" onPress={() => {}} />
    <IllustrationFrame description="Illustrative placeholder icon">
      <NKText variant="title">✦</NKText>
    </IllustrationFrame>
  </View>;
}
