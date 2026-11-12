import React, { useState } from "react";
import { View } from "react-native";
import {
  Button, BottomSheet, Card, Dialog, NKText, ProgressBar, SelectField, StatusBadge,
  Tabs, TextField, useNativeKitTheme, useToast,
  type ButtonVariant, type ButtonSize, type ComponentShape,
  type ComponentTone, type ComponentDensity, type FieldVariant,
} from "@uvse/nativekit";

const buttonVariants:ButtonVariant[]=[
  "primary","secondary","destructive","solid","soft","outline","ghost","link",
];
const buttonSizes:ButtonSize[]=["xs","sm","md","lg","xl"];
const tones:ComponentTone[]=["neutral","primary","info","success","warning","danger"];
const shapes:ComponentShape[]=["square","rounded","pill"];
const densities:ComponentDensity[]=["compact","comfortable","spacious"];
const fieldVariants:FieldVariant[]=["outline","filled","underline","ghost"];
const options=<T extends string>(values:readonly T[])=>values.map(x=>({label:x,value:x}));
export function VariantsGallery(){
  const t=useNativeKitTheme();
  const {notify}=useToast();
  const [variant,setVariant]=useState<ButtonVariant>("primary");
  const [size,setSize]=useState<ButtonSize>("md");
  const [tone,setTone]=useState<ComponentTone>("primary");
  const [shape,setShape]=useState<ComponentShape>("rounded");
  const [density,setDensity]=useState<ComponentDensity>("comfortable");
  const [fieldVariant,setFieldVariant]=useState<FieldVariant>("outline");
  const [value,setValue]=useState("");
  const [dialogOpen,setDialogOpen]=useState(false);
  const [sheetOpen,setSheetOpen]=useState(false);
  const [navTab,setNavTab]=useState("one");
  const v={variant,size,tone,shape,density} as const;
  return <View style={{gap:t.spacing.lg}}>
    <NKText variant="title">Component variation playground</NKText>
    <NKText tone="muted">
      Shared typed variants keep native components consistent. Legacy button variant aliases remain supported.
    </NKText>
    <Card variant="outlined">
      <View style={{gap:t.spacing.md}}>
        <SelectField label="Button style" value={variant} options={options(buttonVariants)}
          onChange={(next)=>{if(next)setVariant(next as ButtonVariant);}} />
        <SelectField label="Size" value={size} options={options(buttonSizes)}
          onChange={(next)=>{if(next)setSize(next as ButtonSize);}} />
        <SelectField label="Tone" value={tone} options={options(tones)}
          onChange={(next)=>{if(next)setTone(next as ComponentTone);}} />
        <SelectField label="Shape" value={shape} options={options(shapes)}
          onChange={(next)=>{if(next)setShape(next as ComponentShape);}} />
        <SelectField label="Density" value={density} options={options(densities)}
          onChange={(next)=>{if(next)setDensity(next as ComponentDensity);}} />
        <Button {...v} onPress={()=>notify({tone:"info",message:"Preview action"})}>Preview action</Button>
        <Button {...v} disabled onPress={()=>{}}>Disabled action</Button>
        <Button {...v} loading onPress={()=>{}}>Loading action</Button>
      </View>
    </Card>
    <NKText variant="heading">Card variations</NKText>
    {(["flat","outlined","raised","interactive","selectable"] as const).map(name=>
      <Card key={name} variant={name} tone={tone} shape={shape} density={density}
        selected={name==="selectable"}
        onPress={name==="interactive"||name==="selectable"?()=>{}:undefined}>
        <NKText variant="label">{name} card</NKText>
        <NKText tone="muted" variant="caption">Semantic border, elevation and radius</NKText>
      </Card>)}
    <NKText variant="heading">Field variation and validation</NKText>
    <SelectField label="Input style" value={fieldVariant} options={options(fieldVariants)}
      onChange={(next)=>{if(next)setFieldVariant(next as FieldVariant);}} />
    <TextField label="Standard input" value={value} onChangeText={setValue}
      variant={fieldVariant} size={size} shape={shape} density={density} />
    <TextField label="Success" value="Confirmed" editable={false}
      variant={fieldVariant} size={size} shape={shape} density={density} validationState="success" />
    <TextField label="Warning" value="Needs review" onChangeText={()=>{}}
      variant={fieldVariant} size={size} validationState="warning" />
    <TextField label="Invalid" value="Incorrect" onChangeText={()=>{}}
      variant={fieldVariant} size={size} error="Correct this value before continuing." />
    <NKText variant="heading">Badge variations</NKText>
    <View style={{flexDirection:"row",flexWrap:"wrap",gap:t.spacing.sm}}>
      {tones.map(item=><StatusBadge key={item} label={item} tone={item}
        size={size} variant="soft" />)}
    </View>
    <View style={{flexDirection:"row",flexWrap:"wrap",gap:t.spacing.sm}}>
      {(["solid","outline","subtle"] as const).map(item=>
        <StatusBadge key={item} label={item} tone={tone} variant={item}
          size={size} density={density} showDot={item!=="subtle"} />)}
    </View>
    <NKText variant="heading">Progress tones and sizes</NKText>
    {(["sm","md","lg"] as const).map(item=>
      <ProgressBar key={item} label={item} size={item} tone={tone}
        shape={shape} value={65} showValue />)}
    <NKText variant="heading">Tab variations</NKText>
    {(["underline","pill","segmented"] as const).map(item=>
      <Tabs key={item} variant={item} value={navTab} onChange={setNavTab}
        size="md" density={density} items={[
          {key:"one",label:"Overview"},{key:"two",label:"Activity"},
          {key:"three",label:"Reports"},
        ]} />)}
    <NKText variant="heading">Dialog and sheet variations</NKText>
    <View style={{flexDirection:"row",gap:t.spacing.sm,flexWrap:"wrap"}}>
      <Button variant="outline" onPress={()=>setDialogOpen(true)}>Open dialog</Button>
      <Button variant="soft" onPress={()=>setSheetOpen(true)}>Open sheet</Button>
    </View>
    <Dialog visible={dialogOpen} title="Confirm sample action" size="sm"
      variant="confirm" message="This example changes no business data."
      onClose={()=>setDialogOpen(false)} onConfirm={()=>setDialogOpen(false)} />
    <BottomSheet visible={sheetOpen} title="Sheet options" size="half"
      onClose={()=>setSheetOpen(false)}>
      <NKText tone="muted">Medium-height sheet, with optional footer and dismissal.</NKText>
      <Button variant="outline" onPress={()=>setSheetOpen(false)}>Close</Button>
    </BottomSheet>
  </View>;
}
