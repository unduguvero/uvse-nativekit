import React, { useState } from "react";
import { View } from "react-native";
import {
  ActionButtonGroup, Avatar, AvatarGroup, BrandHeader, ButtonGroup,
  InvitationCard, InvitePersonPanel, MemberRoleEditor,
  Card, NKText, PaletteSelector, PeopleDirectory, QuickActionsWidget, MetricWidget,
  PeopleWidget, ThemeModeSelector, WelcomeScreen, WidgetGrid,
  useNativeKitTheme, type PaletteSelection, type ThemePreference, type PersonDisplay,
} from "@uvse/nativekit";
import { UVSELogoLockup, UVSESymbol } from "@uvse/nativekit-brand-uvse";
import { PatternSurface } from "@uvse/nativekit-patterns";
const examplePeople:PersonDisplay[]=[
  {id:"a",name:"Alex Morgan",subtitle:"CBO administrator",roleLabel:"Admin",status:"online"},
  {id:"b",name:"Jamie Ochieng",subtitle:"Community coordinator",roleLabel:"Coordinator",status:"online"},
  {id:"c",name:"Taylor Njeri",subtitle:"Group secretary",roleLabel:"Secretary",status:"away"},
  {id:"d",name:"Robin Wanjiku",subtitle:"Group leader",roleLabel:"Leader",status:"busy"},
  {id:"e",name:"Sam Kimani",subtitle:"Finance trustee",roleLabel:"Finance",status:"offline"},
  {id:"f",name:"Casey Otieno",subtitle:"Community member",roleLabel:"Staff",status:"online"},
];
export function PeopleBrandGallery({palette,onPaletteChange,mode,onModeChange}:{
  palette:PaletteSelection;onPaletteChange:(id:PaletteSelection)=>void;
  mode:ThemePreference;onModeChange:(mode:ThemePreference)=>void;
}) {
  const t=useNativeKitTheme();
  const [choice,setChoice]=useState("overview");
  const [features,setFeatures]=useState<string[]>(["alerts"]);
  const [query,setQuery]=useState("");
  const [selected,setSelected]=useState<string[]>([]);
  const [welcome,setWelcome]=useState(false);
  const [message,setMessage]=useState("None");
  const [inviteEmail,setInviteEmail]=useState("");
  const [role,setRole]=useState("member");
  return <View style={{gap:t.spacing.lg}}>
    <Card level="raised">
      <View style={{gap:t.spacing.md}}>
        <NKText variant="heading">Appearance and color schemes</NKText>
        <NKText tone="muted">Eight palettes from the supplied file, plus the original
          NativeKit colors. Every mode follows semantic foreground/background contrast.</NKText>
        <ThemeModeSelector value={mode} onChange={onModeChange}/>
        <PaletteSelector value={palette} onChange={onPaletteChange}/>
        <UVSELogoLockup size={68} tagline="Dynamic vector identity" />
      </View>
    </Card>
    <PatternSurface pattern="topographic" gradient="soft" intensity="ambient">
      <View style={{gap:t.spacing.md}}>
        <BrandHeader/>
        <NKText variant="heading">Subtle theme-aware patterns</NKText>
        <NKText tone="muted">The pattern and logo inherit the active palette.</NKText>
      </View>
    </PatternSurface>
    <Card level="raised">
      <View style={{gap:t.spacing.md}}>
        <NKText variant="heading">Button groups</NKText>
        <ButtonGroup label="Dashboard view" items={[
          {id:"overview",label:"Overview"},{id:"activity",label:"Activity"},
          {id:"insights",label:"Insights"},
        ]} value={choice} onChange={setChoice} fullWidth/>
        <ButtonGroup label="Notification preferences" multiple
          items={[{id:"alerts",label:"Alerts"},{id:"reports",label:"Reports"},
            {id:"updates",label:"Updates"}]}
          values={features} onValuesChange={setFeatures} fullWidth variant="outline"/>
        <ActionButtonGroup actions={[
          {id:"invite",label:"Invite",onPress:()=>setMessage("Invite action selected")},
          {id:"view",label:"View members",variant:"secondary",
            onPress:()=>setMessage("Open member directory")},
        ]}/>
        <NKText variant="caption" tone="muted">Last interaction: {message}</NKText>
      </View>
    </Card>
    <Card level="raised">
      <View style={{gap:t.spacing.md}}>
        <NKText variant="heading">Avatars and member stacks</NKText>
        <View style={{flexDirection:"row",gap:t.spacing.md,alignItems:"center"}}>
          <Avatar name="Alex Morgan" size={64} status="online"/>
          <Avatar name="Taylor Njeri" size={52} shape="rounded" status="away" tone="primary"/>
          <Avatar name="Robin Wanjiku" size={44} shape="square" status="busy"/>
        </View>
        <AvatarGroup people={examplePeople} maxVisible={4} size={48}
          onOverflowPress={()=>setMessage("More members selected")}/>
        <PeopleDirectory people={examplePeople} query={query} onQueryChange={setQuery}
          selectedIds={selected} onSelectionChange={setSelected}/>
        <NKText variant="caption" tone="muted">
          Selected: {selected.join(", ")||"None"}
        </NKText>
      </View>
    </Card>
    <NKText variant="heading">People management templates</NKText>
    <InvitePersonPanel email={inviteEmail} onEmailChange={setInviteEmail}
      role={role} onRoleChange={setRole}
      roles={[{value:"member",label:"Member"},{value:"manager",label:"Manager"}]}
      helper="A reusable form with app-provided invitation and authorization callbacks."
      onInvite={()=>setMessage("Preview only: no invitation was sent")}/>
    <InvitationCard invitation={{id:"example",email:"person@example.com",name:"Sample Person",
      status:"sent",roleLabel:"Member",dateLabel:"Sent today"}}
      onResend={()=>setMessage("Preview only: resend was not called")}/>
    <MemberRoleEditor title="Edit an assigned role" value={role} onChange={setRole}
      roles={[{value:"member",label:"Member"},{value:"manager",label:"Manager"}]}
      onSave={()=>setMessage("Preview only: no role was changed")}/>
    <NKText variant="caption" tone="muted">Action status: {message}</NKText>
    <NKText variant="heading">Responsive widgets</NKText>
    <WidgetGrid minChildWidth={240}>
      <MetricWidget title="Active members" value="24" trend="Illustrative"/>
      <MetricWidget title="Active tasks" value="08" detail="Example widget data"/>
      <PeopleWidget people={examplePeople}/>
      <QuickActionsWidget actions={[
        {id:"communities",title:"Coordinator",description:"View active communities",
          onPress:()=>setMessage("Coordinator example action")},
        {id:"team",title:"People",description:"Open team directory",
          onPress:()=>setMessage("People example action")},
      ]}/>
    </WidgetGrid>
    <Card level="raised">
      <View style={{gap:t.spacing.md}}>
        <NKText variant="heading">Welcome screen</NKText>
        <ActionButtonGroup actions={[
          {id:"toggle",label:welcome?"Hide welcome preview":"Show welcome preview",
            onPress:()=>setWelcome(v=>!v)},
        ]}/>
        {welcome?<View style={{height:530,borderRadius:t.radius.lg,
          overflow:"hidden",borderWidth:1,borderColor:t.colors.border}}>
          <WelcomeScreen title="Welcome to your workspace"
            description="A calm, clear place to work across people, communities and trusted financial workflows."
            eyebrow="GET STARTED" layout="hero"
            illustration={<UVSESymbol size={150}/>}
            primaryActionLabel="Continue"
            onPrimaryAction={()=>setMessage("Continue welcome")}
            secondaryActionLabel="Sign in"
            onSecondaryAction={()=>setMessage("Sign in welcome")}
            footer={<NKText tone="muted" variant="caption">Sample screen · no account is created</NKText>}/>
        </View>:null}
      </View>
    </Card>
  </View>;
}
