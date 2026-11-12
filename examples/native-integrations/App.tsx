import "./global.css";
import React, { useState } from "react";
import { ScrollView, useColorScheme } from "react-native";
import { Button, NativeKitUIProvider, NKText, useNativeKitTheme } from "@uvse/nativekit";
import { Box } from "@uvse/nativekit/ui/box";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { MotionStatus, type MotionPhase } from "@uvse/nativekit-motion";
import {
  AccessibleAction, AccessibleFocusFrame, AccessibleFocusTrap,
  AccessiblePaneTitle, describeProgress,
} from "@uvse/nativekit-a11y";
import { Ionicon } from "@uvse/nativekit-icons/ionicons";

const originalAnimation = require("./assets/pulse.json");
const nativeSources = { loading: originalAnimation, success: originalAnimation };
function Content() {
  const t = useNativeKitTheme();
  const [phase, setPhase] = useState<MotionPhase>("loading");
  const [trap, setTrap] = useState(false);
  return <AccessibleFocusFrame style={{ flex: 1, backgroundColor: t.colors.canvas }}>
    <ScrollView contentContainerStyle={{ padding: t.spacing.lg,
      gap: t.spacing.lg, paddingBottom: 60 }}>
      <AccessiblePaneTitle title="NativeKit Native Integrations" />
      <NKText variant="title">Optional NativeKit integrations</NKText>
      <NKText tone="muted">
        This example requires an Android/iOS development build. Expo Go cannot run it,
        because the accessibility integration uses native code.
      </NKText>
      <Box style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
        <Ionicon name="accessibility-outline" size={32} />
        <NKText variant="label">Modular Ionicons</NKText>
      </Box>
      <NKText variant="heading">Lottie with a static reduced-motion fallback</NKText>
      <MotionStatus phase={phase} sources={nativeSources}
        detail="Animations do not determine whether a backend operation succeeded." />
      <Box style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        <Button onPress={() => setPhase("loading")}>Loading</Button>
        <Button variant="secondary" onPress={() => setPhase("success")}>Success</Button>
        <Button variant="outline" onPress={() => setPhase("error")}>Error</Button>
      </Box>
      <NKText variant="heading">Native focus handling</NKText>
      <AccessibleAction label="Open keyboard and screen-reader focus trap"
        onPress={() => setTrap(true)}>
        <NKText variant="label">Open accessible overlay</NKText>
      </AccessibleAction>
      <NKText tone="muted">{describeProgress(3, 5, "Setup")}</NKText>
    </ScrollView>
    {trap ? <Box style={{ position: "absolute", top: 0, left: 0, right: 0,
      bottom: 0, backgroundColor: t.colors.overlay, justifyContent: "center",
      padding: t.spacing.lg }}>
      <AccessibleFocusTrap forceLock style={{ borderRadius: t.radius.lg,
        backgroundColor: t.colors.surface, padding: t.spacing.lg, gap: t.spacing.md }}>
        <NKText variant="heading">Accessible dialog</NKText>
        <NKText>Focus should be contained inside this region.</NKText>
        <Button onPress={() => setTrap(false)}>Close dialog</Button>
      </AccessibleFocusTrap>
    </Box> : null}
  </AccessibleFocusFrame>;
}
export default function App() {
  const mode = useColorScheme() === "dark" ? "dark" : "light";
  return <SafeAreaProvider>
    <NativeKitUIProvider mode={mode}><Content /></NativeKitUIProvider>
  </SafeAreaProvider>;
}
