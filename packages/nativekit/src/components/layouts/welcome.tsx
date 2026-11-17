import React from "react";
import { ScrollView, View, type StyleProp, type ViewStyle } from "react-native";
import { BrandHeader, type BrandIdentity } from "../people/branding";
import { Button } from "../buttons/button";
import { useAdaptiveLayout } from "./layout";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText } from "./surface";
export type WelcomeLayout="minimal"|"hero"|"split";
export interface WelcomeScreenProps {
  title:string;description:string;eyebrow?:string;
  brand?:BrandIdentity;illustration?:React.ReactNode;backdrop?:React.ReactNode;
  primaryActionLabel?:string;onPrimaryAction:()=>void;
  secondaryActionLabel?:string;onSecondaryAction?:()=>void;
  footer?:React.ReactNode;layout?:WelcomeLayout;style?:StyleProp<ViewStyle>;
}
/** Non-opinionated welcome / entry-screen template. Authentication and routing are host-owned. */
export function WelcomeScreen({title,description,eyebrow,brand,illustration,backdrop,
  primaryActionLabel="Get started",onPrimaryAction,secondaryActionLabel="Sign in",
  onSecondaryAction,footer,layout="hero",style}:WelcomeScreenProps){
  const t=useNativeKitTheme(),adapt=useAdaptiveLayout();
  const sideBySide=layout==="split"&&adapt.size==="expanded";
  return <View style={[{flex:1,backgroundColor:t.colors.canvas,overflow:"hidden"},style]}>
    {backdrop?<View pointerEvents="none" accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{position:"absolute",top:0,left:0,right:0,bottom:0}}>{backdrop}</View>:null}
    <ScrollView contentContainerStyle={{flexGrow:1,padding:t.spacing.lg,
      justifyContent:"space-between",gap:t.spacing.xl}}>
      <BrandHeader identity={brand} compact/>
      <View style={{flex:1,justifyContent:"center",gap:t.spacing.lg,
        flexDirection:sideBySide?"row":"column",alignItems:"center"}}>
        {illustration&&layout!=="minimal"?<View style={{
          flex:sideBySide?1:undefined,minHeight:sideBySide?240:160,
          alignSelf:"stretch",alignItems:"center",justifyContent:"center"}}>
          {illustration}
        </View>:null}
        <View style={{flex:sideBySide?1:undefined,width:sideBySide?undefined:"100%",
          maxWidth:560,gap:t.spacing.md}}>
          {eyebrow?<NKText variant="label"
            style={{color:t.colors.primary}}>{eyebrow}</NKText>:null}
          <NKText accessibilityRole="header" variant="display">{title}</NKText>
          <NKText tone="muted">{description}</NKText>
          <View style={{gap:t.spacing.sm,paddingTop:t.spacing.sm}}>
            <Button fullWidth onPress={onPrimaryAction}>{primaryActionLabel}</Button>
            {onSecondaryAction?<Button fullWidth variant="outline"
              onPress={onSecondaryAction}>{secondaryActionLabel}</Button>:null}
          </View>
        </View>
      </View>
      {footer?<View style={{alignItems:"center"}}>{footer}</View>:null}
    </ScrollView>
  </View>;
}
export function IntroHeader({title,subtitle,leading,action}:{
  title:string;subtitle?:string;leading?:React.ReactNode;action?:React.ReactNode;
}){
  const t=useNativeKitTheme();
  return <View style={{flexDirection:"row",gap:t.spacing.md,alignItems:"center",
    paddingVertical:t.spacing.md}}>
    {leading}
    <View style={{flex:1,gap:3}}>
      <NKText variant="title">{title}</NKText>
      {subtitle?<NKText tone="muted">{subtitle}</NKText>:null}
    </View>
    {action}
  </View>;
}
