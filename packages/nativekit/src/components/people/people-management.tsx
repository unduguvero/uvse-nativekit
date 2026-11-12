import React from "react";
import { View } from "react-native";
import { Card, NKText } from "../layouts/surface";
import { useNativeKitTheme } from "../../providers/provider";
import { Button } from "../buttons/button";
import { SelectField } from "../inputs/advanced-inputs";
import { TextField } from "../inputs/inputs";
import { StatusBadge } from "../data-display/data";
import type { Choice } from "../inputs/choices";

export type InvitationDisplayStatus="draft"|"queued"|"sent"|"accepted"|"expired"|"revoked"|"failed";
export interface InvitationDisplay {
  id:string;email:string;name?:string;roleLabel?:string;
  status:InvitationDisplayStatus;dateLabel?:string;detail?:string;
}
export function InvitationCard({invitation,onResend,onRevoke,busy=false}:{
  invitation:InvitationDisplay;onResend?:(item:InvitationDisplay)=>void;
  onRevoke?:(item:InvitationDisplay)=>void;busy?:boolean;
}) {
  const t=useNativeKitTheme();
  const tone=invitation.status==="accepted"?"success"
    :invitation.status==="failed"||invitation.status==="revoked"?"danger"
    :invitation.status==="expired"?"warning":"info";
  const resendAllowed=["queued","sent","expired","failed"].includes(invitation.status);
  const revokeAllowed=["queued","sent"].includes(invitation.status);
  return <Card variant="outlined">
    <View style={{gap:t.spacing.sm}}>
      <View style={{flexDirection:"row",gap:t.spacing.sm,alignItems:"flex-start"}}>
        <View style={{flex:1,gap:3}}>
          <NKText variant="label">{invitation.name??invitation.email}</NKText>
          {invitation.name?<NKText tone="muted" variant="caption">
            {invitation.email}</NKText>:null}
          {invitation.roleLabel?<NKText tone="muted" variant="caption">
            {invitation.roleLabel}</NKText>:null}
        </View>
        <StatusBadge label={invitation.status} tone={tone} size="sm"/>
      </View>
      {invitation.detail?<NKText tone="muted">{invitation.detail}</NKText>:null}
      {invitation.dateLabel?<NKText variant="caption" tone="muted">
        {invitation.dateLabel}</NKText>:null}
      {(resendAllowed&&onResend||revokeAllowed&&onRevoke)?<View style={{
        flexDirection:"row",flexWrap:"wrap",gap:t.spacing.sm}}>
        {resendAllowed&&onResend?<Button size="sm" variant="outline" loading={busy}
          disabled={busy} onPress={()=>onResend(invitation)}>Resend</Button>:null}
        {revokeAllowed&&onRevoke?<Button size="sm" variant="ghost" tone="danger"
          disabled={busy} onPress={()=>onRevoke(invitation)}>Revoke</Button>:null}
      </View>:null}
    </View>
  </Card>;
}
/** Host provides permitted roles; backend alone decides whether assignment is authorized. */
export function MemberRoleEditor({title="Role assignment",roles,value,onChange,onSave,busy=false,
  description,error}:{
  title?:string;roles:readonly Choice[];value:string;onChange:(v:string)=>void;
  onSave?:()=>void;busy?:boolean;description?:string;error?:string;
}) {
  const t=useNativeKitTheme();
  return <Card variant="outlined">
    <View style={{gap:t.spacing.md}}>
      <NKText variant="heading">{title}</NKText>
      {description?<NKText tone="muted">{description}</NKText>:null}
      <SelectField label="Role" options={roles} value={value} onChange={next=>{if(next!==null)onChange(next);}}
        error={error} disabled={busy}/>
      {onSave?<Button disabled={busy||!value} loading={busy}
        onPress={onSave}>Save role</Button>:null}
    </View>
  </Card>;
}
/** Visual invitation form with host-controlled fields; never sends email itself. */
export function InvitePersonPanel({email,onEmailChange,roles,role,onRoleChange,
  onInvite,busy=false,error,helper}:{
  email:string;onEmailChange:(email:string)=>void;roles:readonly Choice[];
  role:string;onRoleChange:(role:string)=>void;
  onInvite:()=>void;busy?:boolean;error?:string;helper?:string;
}) {
  const t=useNativeKitTheme();
  const validEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  return <Card variant="raised">
    <View style={{gap:t.spacing.md}}>
      <NKText variant="heading">Invite a person</NKText>
      {helper?<NKText tone="muted">{helper}</NKText>:null}
      <TextField label="Email" value={email} onChangeText={onEmailChange}
        inputMode="email" autoCapitalize="none" autoCorrect={false}
        placeholder="someone@example.com" error={error}/>
      <SelectField label="Role" options={roles} value={role}
        onChange={next=>{if(next!==null)onRoleChange(next);}} disabled={busy}/>
      <Button loading={busy} disabled={busy||!validEmail||!role}
        onPress={onInvite}>Send invitation</Button>
    </View>
  </Card>;
}
