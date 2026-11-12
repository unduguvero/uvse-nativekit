import { Box as View } from "../../ui/box";
import React from "react";
import { Pressable, type StyleProp, type ViewStyle } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText } from "../layouts/surface";
import { Button, type ButtonProps } from "./button";
import { type ComponentDensity, type ComponentSize, componentSizes, densityScale } from "../../theme/variant-contract";

export type ToggleItem={id:string;label:string;icon?:React.ReactNode;disabled?:boolean;description?:string};
type GroupBase={label:string;items:readonly ToggleItem[];size?:ComponentSize;density?:ComponentDensity;
  orientation?:"horizontal"|"vertical";variant?:"soft"|"outline"|"solid";fullWidth?:boolean;
  disabled?:boolean;style?:StyleProp<ViewStyle>};
type SingleGroup=GroupBase&{multiple?:false;value:string;onChange:(next:string)=>void;
  values?:never;onValuesChange?:never};
type MultiGroup=GroupBase&{multiple:true;values:readonly string[];
  onValuesChange:(next:string[])=>void;value?:never;onChange?:never};
export type ToggleGroupProps=SingleGroup|MultiGroup;
/** Grouped, accessible selector for related mutually exclusive or multi-toggle actions. */
export function ToggleGroup(props:ToggleGroupProps){
 const {items,label,orientation="horizontal",variant="soft",size="md",
   density="comfortable",fullWidth=false,disabled=false,style}=props;
 const t=useNativeKitTheme();
 const selected=(id:string)=>props.multiple?props.values.includes(id):props.value===id;
 const toggle=(id:string)=>{if(props.multiple){
   props.onValuesChange(props.values.includes(id)?props.values.filter(v=>v!==id):[...props.values,id]);
 }else{props.onChange(id);}};
 return <View accessibilityRole={props.multiple?"none":"radiogroup"} accessibilityLabel={label}
   style={[{flexDirection:orientation==="horizontal"?"row":"column",
     overflow:"hidden",borderWidth:1,borderColor:t.colors.border,borderRadius:t.radius.md,
     alignSelf:fullWidth?"stretch":"flex-start",backgroundColor:t.colors.surface},style]}>
   {items.map((item,i)=>{
     const on=selected(item.id),blocked=disabled||!!item.disabled;
     const activeColor=t.colors.primary;
     return <Pressable key={item.id} onPress={()=>toggle(item.id)} disabled={blocked}
       accessibilityRole={props.multiple?"checkbox":"radio"}
       accessibilityLabel={item.label}
       accessibilityHint={item.description}
       accessibilityState={{checked:props.multiple?on:undefined,
         selected:!props.multiple?on:undefined,disabled:blocked}}
       style={{minHeight:Math.max(44,componentSizes[size]),flex:fullWidth?1:undefined,
         flexDirection:"row",justifyContent:"center",alignItems:"center",
         gap:t.spacing.xs,paddingHorizontal:Math.round(t.spacing.sm*densityScale[density])+4,
         paddingVertical:t.spacing.xs,opacity:blocked ? 0.48 : 1,
         backgroundColor:on?(variant==="solid"?activeColor:t.colors.secondary)
           :variant==="soft"?t.colors.inset:"transparent",
         borderColor:t.colors.border,
         borderLeftWidth:orientation==="horizontal"&&i>0?1:0,
         borderTopWidth:orientation==="vertical"&&i>0?1:0}}>
       {item.icon}
       <NKText variant="label" numberOfLines={2}
         style={{textAlign:"center",color:on&&variant==="solid"?t.colors.onPrimary:
           on?t.colors.primary:t.colors.foreground}}>{item.label}</NKText>
     </Pressable>;
   })}
 </View>;
}
export interface GroupAction {id:string;label:string;onPress:()=>void;
  variant?:ButtonProps["variant"];disabled?:boolean;loading?:boolean;icon?:React.ReactNode;}
/** Related commands without a false selected state. */
export function ActionGroup({actions,alignment="start",size="md",wrap=true}:{
  actions:readonly GroupAction[];alignment?:"start"|"end"|"center";size?:ComponentSize;wrap?:boolean;
}){
 const t=useNativeKitTheme();
 return <View style={{flexDirection:"row",flexWrap:wrap?"wrap":"nowrap",
   justifyContent:alignment==="start"?"flex-start":alignment==="end"?"flex-end":"center",
   gap:t.spacing.sm}}>
   {actions.map(a=><Button key={a.id} variant={a.variant??"outline"} size={size}
     leading={a.icon} disabled={a.disabled} loading={a.loading} onPress={a.onPress}>{a.label}</Button>)}
 </View>;
}
