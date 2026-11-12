import React, { useState } from "react";
import { View } from "react-native";
import {
  Button, Card, NKText, SelectField, SegmentedControl,
  useNativeKitTheme,
} from "@uvse/nativekit";
import {
  PatternBackdrop, PatternCanvas, PatternDivider, PatternEdge, PatternPlaceholder,
  PatternSection, PatternSheetSurface, PatternSurface,
  patternCatalog, patternNames,
  type PatternName, type PatternPalette, type PatternIntensity,
  type PatternGradient, type PatternMode,
} from "@uvse/nativekit-patterns";

const patternChoices = patternNames.map((name)=>({
  value:name, label:name.replaceAll("-"," "), description:patternCatalog[name].description,
}));
const palettes: PatternPalette[]=["auto","monochrome","brand","ocean","forest","sunset","vibrant","original"];
const intensities: PatternIntensity[]=["ambient","subtle","balanced","strong","vivid"];
const gradients: PatternGradient[]=["none","soft","brand","ocean","forest","sunset"];
const modes: PatternMode[]=["inherit","system","light","dark"];
const choices=<T extends string>(entries:readonly T[])=>entries.map(x=>({value:x,label:x}));
export function PatternGallery() {
  const t=useNativeKitTheme();
  const [pattern,setPattern]=useState<PatternName>("topographic");
  const [palette,setPalette]=useState<PatternPalette>("auto");
  const [intensity,setIntensity]=useState<PatternIntensity>("ambient");
  const [gradient,setGradient]=useState<PatternGradient>("soft");
  const [mode,setMode]=useState<PatternMode>("inherit");
  const [edge,setEdge]=useState<"top"|"bottom"|"left"|"right">("bottom");
  const appearance={pattern,palette,intensity,gradient,mode} as const;
  return <View style={{gap:t.spacing.lg}}>
    <NKText variant="title">Theme-aware SVG patterns</NKText>
    <NKText tone="muted">
      Six cleaned vector geometries from the uploaded collection. Ambient by default;
      stronger brand palettes are opt-in. The artwork is decorative and never steals focus.
    </NKText>
    <Card variant="outlined">
      <View style={{gap:t.spacing.md}}>
        <SelectField label="Geometry" options={patternChoices} value={pattern}
          onChange={(value)=>{if(value)setPattern(value as PatternName);}} />
        <SelectField label="Palette" options={choices(palettes)} value={palette}
          onChange={(value)=>{if(value)setPalette(value as PatternPalette);}} />
        <SelectField label="Intensity" options={choices(intensities)} value={intensity}
          onChange={(value)=>{if(value)setIntensity(value as PatternIntensity);}} />
        <SelectField label="Gradient" options={choices(gradients)} value={gradient}
          onChange={(value)=>{if(value)setGradient(value as PatternGradient);}} />
        <SelectField label="Theme mode" options={choices(modes)} value={mode}
          onChange={(value)=>{if(value)setMode(value as PatternMode);}} />
      </View>
    </Card>
    <PatternSurface {...appearance} level="raised" style={{minHeight:230}}>
      <View style={{gap:t.spacing.md, minHeight:170,justifyContent:"center"}}>
        <NKText variant="heading">Decorative raised surface</NKText>
        <NKText>
          Content remains above the pattern. The SVG uses semantic colors and
          respects the app's theme, including dark mode.
        </NKText>
        <Button size="sm" variant="outline" onPress={()=>setIntensity("ambient")}>
          Make subtle
        </Button>
      </View>
      <PatternEdge pattern="looping-lines" edge={edge} thickness={26}
        palette={palette} intensity="subtle" />
    </PatternSurface>
    <SelectField label="Container edge" options={choices(["top","bottom","left","right"])}
      value={edge} onChange={(value)=>{if(value)setEdge(value as typeof edge);}} />
    <PatternSection title="Patterned section" description="Surface, section and content layering"
      pattern={pattern} palette={palette} intensity="subtle" gradient="soft">
      <NKText variant="body">Sections share radius, border and spacing tokens.</NKText>
    </PatternSection>
    <PatternPlaceholder pattern={pattern} palette="monochrome" intensity="subtle"
      title="No content yet" message="Placeholders can use subtle artwork without distracting from the message." />
    <PatternSheetSurface {...appearance}>
      <NKText variant="heading">Sheet visual surface</NKText>
      <NKText tone="muted">Embed this layout in a real BottomSheet for modal behavior.</NKText>
    </PatternSheetSurface>
    <NKText variant="heading">Container edge / divider</NKText>
    <PatternDivider pattern="looping-lines" palette={palette} intensity="balanced" thickness={20} />
    <NKText variant="heading">Special accent (opt-in)</NKText>
    <PatternCanvas pattern="geometric-tiles" palette="vibrant" intensity="vivid"
      gradient="ocean" style={{minHeight:140,borderRadius:t.radius.lg,padding:t.spacing.md}}>
      <View style={{gap:t.spacing.sm,padding:t.spacing.md,backgroundColor:t.colors.surface,
        borderRadius:t.radius.md,alignSelf:"flex-start",maxWidth:260}}>
        <NKText variant="heading">Campaign banner</NKText>
        <NKText variant="caption">Use strong palettes only with a contrast-safe content scrim.</NKText>
      </View>
    </PatternCanvas>
  </View>;
}
