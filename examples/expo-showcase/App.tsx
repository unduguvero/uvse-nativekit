import "./global.css";
import React, { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import {
  Button, Card, CardSkeleton, NativeKitProvider, NKText, PasswordField,
  OTPInput, ProgressBar, StateView, SwitchField, Tabs, ToastProvider, useToast,
} from "@uvse/nativekit";
import { GradientPanel, LineChart } from "@uvse/nativekit-charts";
import { OnboardingChecklist, WizardPanel, useWizard } from "@uvse/nativekit-workflows";
import { AdvancedGallery } from "./AdvancedGallery";
import { WorkflowGallery } from "./WorkflowGallery";
import { GraphicsGallery } from "./GraphicsGallery";
import { IdentityFilesGallery } from "./IdentityFilesGallery";
import { TreeGallery } from "./TreeGallery";
import { PatternGallery } from "./PatternGallery";
import { VariantsGallery } from "./VariantsGallery";
import { PeopleBrandGallery } from "./PeopleBrandGallery";
import { BrandProvider, type PaletteSelection, type ThemePreference } from "@uvse/nativekit";
import { makeUVSEIdentity } from "@uvse/nativekit-brand-uvse";

function Demo({palette,onPaletteChange,mode,onModeChange}: {
  palette:PaletteSelection;onPaletteChange:(p:PaletteSelection)=>void;
  mode:ThemePreference;onModeChange:(m:ThemePreference)=>void;
}) {
  const [tab, setTab] = useState("components");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [enabled, setEnabled] = useState(true);
  const { notify } = useToast();
  const steps = useMemo(() => [
    { id: "profile", label: "Profile", validate: () => password.length >= 4 },
    { id: "security", label: "Security", validate: () => otp.length === 6 },
    { id: "review", label: "Review" },
  ], [password, otp]);
  const wizard = useWizard({ steps, onFinish: async () => { notify({
    tone: "success", title: "Onboarding complete", message: "Example workflow finished",
  }); } });
  return <ScrollView contentContainerStyle={{ padding: 20, gap: 18, paddingBottom: 56 }}>
    <NKText variant="title">NativeKit Showcase</NKText>
    <NKText tone="muted">Standalone components, adaptive workflows, state feedback and SVG graphics.</NKText>
    <Tabs value={tab} onChange={setTab} items={[
      { key: "components", label: "Components" },
      { key: "workflow", label: "Workflow" },
      { key: "states", label: "States" },
      { key: "advanced", label: "Advanced" },
      { key: "journeys", label: "Journeys" },
      { key: "media", label: "Media" },
      { key: "identity", label: "Identity & Files" },
      { key: "tree", label: "Tree" },
      { key: "patterns", label: "Patterns" },
      { key: "variants", label: "Variants" },
      { key: "people", label: "People & Theme" },
    ]} />
    {tab === "components" ? <>
      <GradientPanel>
        <NKText variant="heading" style={{ color: "#FFFFFF" }}>Elevated surfaces</NKText>
        <NKText style={{ color: "#EAF6FF" }}>Subtle depth, gradient graphics and useful data.</NKText>
      </GradientPanel>
      <Card><View style={{ gap: 14 }}>
        <PasswordField label="Password" value={password} onChangeText={setPassword}
          hint="Enter four or more characters to validate the first wizard step." />
        <OTPInput value={otp} onChange={setOtp} />
        <SwitchField label="Notifications" description="Receive local feedback" value={enabled}
          onValueChange={setEnabled} />
        <Button onPress={() => enabled && notify({
          title: "Updated", message: "This is a sample success toast", tone: "success",
        })}>Show success toast</Button>
        <ProgressBar label="Sample progress" value={65} showValue />
      </View></Card>
      <LineChart title="Illustrative orders" data={[
        { label: "Mon", value: 10 }, { label: "Tue", value: 19 },
        { label: "Wed", value: 13 }, { label: "Thu", value: 28 },
      ]} />
      <CardSkeleton rows={3} />
    </> : tab === "workflow" ? <>
      <WizardPanel steps={steps} index={wizard.index} completed={wizard.completed}
        busy={wizard.busy} error={wizard.error} onBack={wizard.back}
        onNext={() => { void wizard.next(); }} onSelect={wizard.goTo}>
        <NKText variant="heading">{wizard.currentStep?.label ?? "Step"}</NKText>
        <NKText tone="muted">Enter your password and six-digit code in Components to validate the sample wizard.</NKText>
      </WizardPanel>
      <OnboardingChecklist items={[
        { id: "setup", label: "Configure theme", done: true },
        { id: "auth", label: "Verify credentials", done: !!password },
        { id: "security", label: "Complete OTP", done: otp.length === 6 },
      ]} />
    </> : tab === "advanced" ? <AdvancedGallery />
      : tab === "journeys" ? <WorkflowGallery />
      : tab === "media" ? <GraphicsGallery />
      : tab === "identity" ? <IdentityFilesGallery />
      : tab === "tree" ? <TreeGallery />
      : tab === "patterns" ? <PatternGallery />
      : tab === "variants" ? <VariantsGallery />
      : tab === "people" ? <PeopleBrandGallery palette={palette}
          onPaletteChange={onPaletteChange} mode={mode} onModeChange={onModeChange}/>
      : <>
      <StateView state="empty" actionLabel="Refresh" onAction={() => notify({ message: "No records yet", tone: "info" })} />
      <StateView state="error" actionLabel="Retry" onAction={() => notify({ message: "Retry example", tone: "warning" })} />
      <StateView state="success" />
      <StateView state="partial_success" />
    </>}
  </ScrollView>;
}
export default function App() {
  const [mode,setMode]=useState<ThemePreference>("system");
  const [palette,setPalette]=useState<PaletteSelection>("default");
  return <NativeKitProvider mode={mode} palette={palette}>
    <BrandProvider identity={makeUVSEIdentity({tagline:"Work made simple"})}>
    <ToastProvider>
      <View style={{ flex: 1, paddingTop: 48 }}>
        <Demo mode={mode} onModeChange={setMode} palette={palette} onPaletteChange={setPalette} />
      </View>
    </ToastProvider>
    </BrandProvider>
  </NativeKitProvider>;
}
