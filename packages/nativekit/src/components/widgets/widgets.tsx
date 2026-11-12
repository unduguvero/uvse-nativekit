import { Box as View } from "../../ui/box";
import React, { useState } from "react";
import {
  ActivityIndicator, Pressable, type LayoutChangeEvent, type StyleProp, type ViewStyle,
} from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { Card, NKText } from "../layouts/surface";
import { AvatarGroup, type PersonDisplay } from "../people/people";
import { Button } from "../buttons/button";
import { widgetColumnCount } from "../../utils/widget-layout";
export * from "../../utils/widget-layout";

export type WidgetState="ready"|"loading"|"empty"|"error";
export interface WidgetShellProps {
  title:string;eyebrow?:string;subtitle?:string;state?:WidgetState;
  message?:string;actionLabel?:string;onAction?:()=>void;
  headerAction?:React.ReactNode;children?:React.ReactNode;
  height?:number;style?:StyleProp<ViewStyle>;
}
export function WidgetShell({title,eyebrow,subtitle,state="ready",message,actionLabel,
  onAction,headerAction,children,height,style}:WidgetShellProps){
  const t=useNativeKitTheme();
  return <Card level="raised" style={[{minHeight:height??150},style]}>
    <View style={{gap:t.spacing.md}}>
      <View style={{flexDirection:"row",alignItems:"flex-start",gap:t.spacing.sm}}>
        <View style={{flex:1,gap:3}}>
          {eyebrow?<NKText variant="caption" tone="muted">{eyebrow}</NKText>:null}
          <NKText variant="heading">{title}</NKText>
          {subtitle?<NKText variant="caption" tone="muted">{subtitle}</NKText>:null}
        </View>
        {headerAction}
      </View>
      {state==="loading"?<View accessibilityLiveRegion="polite" style={{
        alignItems:"center",justifyContent:"center",minHeight:100}}>
        <ActivityIndicator color={t.colors.primary}/>
        <NKText variant="caption" tone="muted">Loading {title.toLocaleLowerCase()}…</NKText>
      </View>:state==="empty"||state==="error"?
        <View accessibilityLiveRegion="polite" style={{minHeight:90,
          justifyContent:"center",gap:t.spacing.sm}}>
          <NKText tone={state==="error"?"danger":"muted"}>
            {message??(state==="error"?"Unable to load this widget":"Nothing to show yet")}
          </NKText>
          {onAction&&actionLabel?<Button variant="outline" onPress={onAction}>
            {actionLabel}</Button>:null}
        </View>:children}
    </View>
  </Card>;
}
export function WidgetGrid({children,minChildWidth=260,maxColumns=3,gap,style}:{
  children:React.ReactNode;minChildWidth?:number;maxColumns?:number;gap?:number;
  style?:StyleProp<ViewStyle>;
}){
  const t=useNativeKitTheme();
  const [width,setWidth]=useState(0);
  const spacing=gap??t.spacing.md;
  const columns=widgetColumnCount(width,minChildWidth,maxColumns);
  const tiles=React.Children.toArray(children);
  const tileWidth=width>0?Math.max(0,(width-(columns-1)*spacing)/columns):undefined;
  return <View onLayout={(event: LayoutChangeEvent)=>{
    const next=event.nativeEvent.layout.width;
    if(Math.abs(next-width)>1)setWidth(next);
  }} style={[{flexDirection:"row",flexWrap:"wrap",gap:spacing},style]}>
    {tiles.map((child,i)=><View key={i} style={{width:tileWidth??"100%"}}>
      {child}
    </View>)}
  </View>;
}
export function MetricWidget({title,value,detail,trend,icon,state="ready"}:{
  title:string;value:string;detail?:string;trend?:string;icon?:React.ReactNode;
  state?:WidgetState;
}){
  const t=useNativeKitTheme();
  return <WidgetShell title={title} state={state} headerAction={icon}>
    <View style={{gap:t.spacing.sm}}>
      <NKText variant="display" adjustsFontSizeToFit numberOfLines={1}>{value}</NKText>
      {detail?<NKText variant="caption" tone="muted">{detail}</NKText>:null}
      {trend?<NKText variant="label" style={{color:t.colors.success}}>{trend}</NKText>:null}
    </View>
  </WidgetShell>;
}
export function QuickActionsWidget({title="Quick actions",actions}:{
  title?:string;actions:readonly {id:string;title:string;description?:string;
    onPress:()=>void;disabled?:boolean;icon?:React.ReactNode}[];
}){
  const t=useNativeKitTheme();
  return <WidgetShell title={title} state={actions.length?"ready":"empty"}
    message="No actions available">
    <View style={{gap:t.spacing.sm}}>
      {actions.map(a=><Pressable key={a.id} onPress={a.onPress} disabled={a.disabled}
        accessibilityRole="button" accessibilityLabel={a.title}
        accessibilityState={{disabled:a.disabled}}
        style={{minHeight:52,flexDirection:"row",alignItems:"center",gap:t.spacing.md,
          backgroundColor:t.colors.inset,borderRadius:t.radius.md,padding:t.spacing.sm,
          opacity:a.disabled ? 0.45 : 1}}>
        {a.icon}
        <View style={{flex:1}}>
          <NKText variant="label">{a.title}</NKText>
          {a.description?<NKText variant="caption" tone="muted">{a.description}</NKText>:null}
        </View>
        <NKText tone="muted">›</NKText>
      </Pressable>)}
    </View>
  </WidgetShell>;
}
export function PeopleWidget({title="People",people,onSeeAll}:{
  title?:string;people:readonly PersonDisplay[];onSeeAll?:()=>void;
}){
  const t=useNativeKitTheme();
  return <WidgetShell title={title} state={people.length?"ready":"empty"} message="No people to display"
    headerAction={onSeeAll?<Button size="sm" variant="ghost" onPress={onSeeAll}>See all</Button>:null}>
    <View style={{gap:t.spacing.md}}>
      <AvatarGroup people={people} maxVisible={5}/>
      <NKText variant="caption" tone="muted">{people.length} people</NKText>
    </View>
  </WidgetShell>;
}
