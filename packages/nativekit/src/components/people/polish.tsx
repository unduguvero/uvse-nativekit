import React, { useState } from "react";
import { Pressable, View, type ImageSourcePropType, Image } from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { Avatar as GAvatar } from "../../ui/avatar";
import { NKText, Card } from "../layouts/surface";
import { Button } from "../buttons/button";

export type AvatarShape="circle"|"rounded"|"square";
export type AvatarStatus="online"|"away"|"busy"|"offline";
export function Avatar({name,image,size=44,accessibilityLabel,shape="circle",status,tone="neutral"}:{
  name:string;image?:ImageSourcePropType;size?:number;accessibilityLabel?:string;
  shape?:AvatarShape;status?:AvatarStatus;
  tone?:"neutral"|"primary"|"success"|"warning";
}){
  const t=useNativeKitTheme();
  const initials=name.trim().split(/\s+/).slice(0,2).map(part=>part.slice(0,1))
    .join("").toLocaleUpperCase()||"?";
  const radius=shape==="square"?t.radius.sm:shape==="rounded"?t.radius.md:size/2;
  const dot=status==="online"?t.colors.success:status==="away"?t.colors.warning:
    status==="busy"?t.colors.danger:t.colors.muted;
  const bg=tone==="primary"?t.colors.primary:
    tone==="success"?t.colors.success:tone==="warning"?t.colors.warning:t.colors.secondary;
  const fg=tone==="neutral"?t.colors.onSecondary:t.colors.onPrimary;
  return <View accessible accessibilityRole="image"
    accessibilityLabel={accessibilityLabel??(name+(status?", "+status:""))}
    style={{width:size,height:size}}>
    <GAvatar className="bg-secondary" style={{width:size,height:size,borderRadius:radius,overflow:"hidden",
      backgroundColor:bg,alignItems:"center",justifyContent:"center"}}>
      {image?<Image source={image} resizeMode="cover"
        style={{width:size,height:size,borderRadius:radius}}/>:
        <NKText variant="label" style={{color:fg,fontSize:Math.max(11,Math.round(size*.30))}}>
          {initials}
        </NKText>}
    </GAvatar>
    {status?<View accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
      style={{position:"absolute",right:0,bottom:0,
        width:Math.max(9,size*.25),height:Math.max(9,size*.25),
        borderRadius:size*.2,backgroundColor:dot,borderWidth:2,borderColor:t.colors.surface}}/>:null}
  </View>;
}
export function ProfileCard({ name, subtitle, avatar, actionLabel, onAction }: {
  name: string; subtitle?: string; avatar?: ImageSourcePropType;
  actionLabel?: string; onAction?: () => void;
}) {
  const t = useNativeKitTheme();
  return <Card level="raised"><View style={{ flexDirection: "row", gap: t.spacing.md, alignItems: "center" }}>
    <Avatar name={name} image={avatar} />
    <View style={{ flex: 1, gap: 4 }}>
      <NKText variant="label">{name}</NKText>
      {subtitle ? <NKText variant="caption" tone="muted">{subtitle}</NKText> : null}
    </View>
    {actionLabel && onAction ? <Button variant="ghost" size="sm" onPress={onAction}>{actionLabel}</Button> : null}
  </View></Card>;
}
export function Accordion({ title, children, defaultOpen = false, open: controlled,
  onOpenChange }: {
  title: string; children: React.ReactNode; defaultOpen?: boolean;
  open?: boolean; onOpenChange?: (open: boolean) => void;
}) {
  const t = useNativeKitTheme();
  const [internal, setInternal] = useState(defaultOpen);
  const expanded = controlled ?? internal;
  const toggle = () => {
    onOpenChange?.(!expanded);
    if (controlled === undefined) setInternal(!expanded);
  };
  return <View style={{ borderWidth: 1, borderColor: t.colors.border,
    backgroundColor: t.colors.surface, borderRadius: t.radius.md, overflow: "hidden" }}>
    <Pressable accessibilityRole="button" accessibilityLabel={title}
      accessibilityState={{ expanded }} onPress={toggle}
      style={{ padding: t.spacing.md, flexDirection: "row", alignItems: "center" }}>
      <NKText variant="label" style={{ flex: 1 }}>{title}</NKText>
      <NKText tone="muted">{expanded ? "−" : "+"}</NKText>
    </Pressable>
    {expanded ? <View style={{ padding: t.spacing.md, paddingTop: 0 }}>{children}</View> : null}
  </View>;
}
/** A platform picker adapter; the UI kit does not request file system permissions. */
export function FilePickerField({ label, files, onOpen, error, disabled }: {
  label: string; files?: readonly string[]; onOpen: () => void;
  error?: string; disabled?: boolean;
}) {
  const t = useNativeKitTheme();
  return <View style={{ gap: 6 }}>
    <NKText variant="label">{label}</NKText>
    <Pressable accessibilityRole="button" accessibilityLabel={"Choose " + label}
      accessibilityState={{ disabled }} disabled={disabled}
      onPress={onOpen} style={{ minHeight: 48, padding: t.spacing.md,
        backgroundColor: t.colors.surface, borderRadius: t.radius.md,
        borderWidth: 1, borderColor: error ? t.colors.danger : t.colors.borderStrong,
        justifyContent: "center", opacity: disabled ? 0.5 : 1 }}>
      <NKText tone={files?.length ? "default" : "muted"}>
        {files?.length ? files.join(", ") : "Choose files"}
      </NKText>
    </Pressable>
    {error ? <NKText variant="caption" tone="danger">{error}</NKText> : null}
  </View>;
}
