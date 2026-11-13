import React, { useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import { Card, NKText, SlideIn, useNativeKitTheme } from "@uvse/nativekit";
import { BarChart, ChartLegend, ChartTooltip, DonutChart, GradientBackground, GradientBorder,
  GradientButton, IllustrationFrame, LineChart, ProgressRing } from "@uvse/nativekit-charts";
const demo = [
  { label: "Mon", value: 10 }, { label: "Tue", value: 19 },
  { label: "Wed", value: 13 }, { label: "Thu", value: 28 },
];
export function GraphicsGallery() {
  const t = useNativeKitTheme();
  const [width, setWidth] = useState(300);
  const onLayout = (event: LayoutChangeEvent) => {
    const actual = event.nativeEvent.layout.width;
    setWidth(previous => Math.abs(previous - actual) > 1 ? actual : previous);
  };
  const chartWidth = Math.max(160, Math.min(width, 530));
  return <View style={{ gap: 20 }}>
    <GradientBackground style={{ minHeight: 148, padding: 24, justifyContent: "center" }}>
      <NKText variant="heading" style={{ color: t.colors.onPrimary }}>Rich graphics</NKText>
      <NKText style={{ color: t.colors.onPrimary }}>Gradients, SVG and chart rendering in a native UI.</NKText>
    </GradientBackground>
    <SlideIn><Card>
      <View onLayout={onLayout} style={{ width: "100%" }}>
        <LineChart title="Example line chart" data={demo} width={chartWidth} />
      </View>
    </Card></SlideIn>
    <Card>
      <View onLayout={onLayout} style={{ width: "100%" }}>
        <BarChart title="Example bar chart" data={demo} width={chartWidth} />
      </View>
    </Card>
    <Card><DonutChart title="Example share" data={demo} /></Card>
    <GradientBorder><NKText variant="label">Subtle gradient border</NKText></GradientBorder>
    <ProgressRing value={64} label="Example completion" />
    <ChartLegend items={[{ id: "a", label: "Received", value: "56", color: t.colors.primary },
      { id: "b", label: "Pending", value: "14", color: t.colors.focus }]} />
    <ChartTooltip label="Illustrative amount" value="KES 2,450" detail="Example data" />
    <GradientButton title="Gradient action" onPress={() => {}} />
    <IllustrationFrame description="Illustrative placeholder icon">
      <NKText variant="title">✦</NKText>
    </IllustrationFrame>
  </View>;
}
