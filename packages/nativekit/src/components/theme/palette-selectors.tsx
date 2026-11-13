import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { NKText } from "../layouts/surface";
import { useNativeKitTheme, type ThemePreference } from "../../providers/provider";
import { paletteCatalog, paletteIds, type PaletteSelection } from "../../theme/palette-presets";
import { uvseBrandColors } from "../../theme/uvse-brand";
export function ThemeModeSelector({value,onChange}:{
  value:ThemePreference;onChange:(next:ThemePreference)=>void;
}) {
  const t=useNativeKitTheme();
  const options:readonly ThemePreference[]=["system","light","dark"];
  return <View accessibilityRole="radiogroup" accessibilityLabel="Appearance" style={{flexDirection:"row",gap:t.spacing.sm}}>
    {options.map(mode=><Pressable key={mode} onPress={()=>onChange(mode)} accessibilityRole="radio"
      accessibilityState={{selected:value===mode}}
      style={{minHeight:44,flex:1,alignItems:"center",justifyContent:"center",
        borderWidth:1,borderColor:value===mode?t.colors.primary:t.colors.border,
        borderRadius:t.radius.md,backgroundColor:value===mode?t.colors.secondary:t.colors.surface}}>
      <NKText variant="label">{mode[0]!.toUpperCase()+mode.slice(1)}</NKText>
    </Pressable>)}
  </View>;
}
export function PaletteSelector({value,onChange,includeDefault=true}:{
  value:PaletteSelection;onChange:(palette:PaletteSelection)=>void;includeDefault?:boolean;
}) {
  const t=useNativeKitTheme();
  const ids:PaletteSelection[]=includeDefault?["uvse","classic-blue",...paletteIds]:[...paletteIds];
  return <ScrollView horizontal keyboardShouldPersistTaps="handled"
    contentContainerStyle={{gap:t.spacing.sm,paddingVertical:4}}>
    {ids.map(id=>{
      const swatches=id==="uvse"||id==="default" ? [
        uvseBrandColors.emeraldGreen,uvseBrandColors.sneezeweeds,
        uvseBrandColors.norfolkGreen,uvseBrandColors.macadamiaBeige,
        uvseBrandColors.whiteChalk,
      ] : id==="classic-blue" ? ["#24649A","#64B9F7","#E8F2FC","#203A52","#8FC5F2"]
        :paletteCatalog[id].swatches.map(s=>s.hex);
      const label=id==="uvse"||id==="default"?"UVSE"
        :id==="classic-blue"?"Classic Blue":paletteCatalog[id].label;
      const selected=id===value || (value==="default" && id==="uvse");
      return <Pressable key={id} accessibilityRole="radio" accessibilityLabel={label+" palette"}
        accessibilityState={{selected}} onPress={()=>onChange(id)}
        style={{minWidth:110,padding:t.spacing.sm,gap:t.spacing.sm,
          borderRadius:t.radius.md,borderWidth:selected?2:1,
          borderColor:selected?t.colors.primary:t.colors.border,
          backgroundColor:t.colors.surface}}>
        <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
          style={{flexDirection:"row",gap:3}}>
          {swatches.map((hex,i)=><View key={i} style={{backgroundColor:hex,width:17,height:21,
            borderRadius:4,borderWidth:0.5,borderColor:t.colors.border}}/>)}
        </View>
        <NKText variant="caption">{label}</NKText>
      </Pressable>;
    })}
  </ScrollView>;
}
