import React from "react";
import { Pressable, View } from "react-native";
import { Button } from "../buttons/button";
import { TextField, TOTPInput } from "../inputs/inputs";
import { useNativeKitTheme } from "../../providers/provider";
import { Card, NKText } from "../layouts/surface";

/** Controlled input; never normalizes, persists or logs secrets. */
export function RecoveryCodeInput({ value, onChangeText, label = "Recovery code",
  error, disabled, placeholder = "Enter recovery code" }: {
  value: string; onChangeText: (value: string) => void;
  label?: string; error?: string; disabled?: boolean; placeholder?: string;
}) {
  return <TextField label={label} value={value} onChangeText={onChangeText}
    editable={!disabled} error={error} placeholder={placeholder}
    autoCorrect={false} autoCapitalize="none" spellCheck={false}
    secureTextEntry textContentType="none" autoComplete="off" />;
}
export function SecureCodeDisplay({ value, revealed = false, label = "Recovery code",
  onCopy, disabled }: {
  value: string; revealed?: boolean; label?: string;
  onCopy?: (value: string) => void | Promise<void>; disabled?: boolean;
}) {
  const t = useNativeKitTheme();
  return <View style={{ flexDirection: "row", alignItems: "center", gap: t.spacing.sm }}>
    <View style={{ flex: 1, backgroundColor: t.colors.inset, borderRadius: t.radius.sm,
      padding: t.spacing.md, minHeight: 48, justifyContent: "center" }}>
      <NKText variant="mono" accessibilityLabel={revealed ? label + ": " + value : label + " hidden"}>
        {revealed ? value : "•••• ••••"}
      </NKText>
    </View>
    {onCopy ? <Pressable accessibilityRole="button" accessibilityLabel={"Copy " + label}
      accessibilityState={{ disabled: disabled || !revealed }} disabled={disabled || !revealed}
      onPress={() => { void onCopy(value); }} style={{ minHeight: 48, justifyContent: "center",
        opacity: disabled || !revealed ? 0.4 : 1 }}>
      <NKText variant="label" style={{ color: t.colors.primary }}>Copy</NKText>
    </Pressable> : null}
  </View>;
}
export function RecoveryCodeGrid({
  codes, revealed, onRevealRequest, onHide, onCopyAll, onSaveSecurely,
}: {
  codes: readonly string[]; revealed: boolean;
  onRevealRequest?: () => void; onHide?: () => void;
  onCopyAll?: (codes: readonly string[]) => void | Promise<void>;
  onSaveSecurely?: (codes: readonly string[]) => void | Promise<void>;
}) {
  const t = useNativeKitTheme();
  return <Card level="raised"><View style={{ gap: t.spacing.md }}>
    <NKText variant="heading">Save recovery codes</NKText>
    <NKText tone="muted">These one-time codes can help recover access. Keep them private.</NKText>
    {revealed ? <View style={{ gap: t.spacing.sm }}>
      {codes.map((code, index) => <SecureCodeDisplay key={index} value={code} revealed
        label={"Recovery code " + (index + 1)} />)}
    </View> : <View style={{ backgroundColor: t.colors.inset, padding: t.spacing.lg,
      borderRadius: t.radius.md, alignItems: "center" }}>
      <NKText variant="label">Recovery codes are hidden</NKText>
    </View>}
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: t.spacing.sm }}>
      {revealed ? <>
        {onHide ? <Button variant="outline" onPress={onHide}>Hide codes</Button> : null}
        {onCopyAll ? <Button variant="secondary" onPress={() => { void onCopyAll(codes); }}>
          Copy codes
        </Button> : null}
        {onSaveSecurely ? <Button variant="outline" onPress={() => { void onSaveSecurely(codes); }}>
          Save securely
        </Button> : null}
      </> : onRevealRequest ? <Button onPress={onRevealRequest}>Reveal codes</Button> : null}
    </View>
    <NKText variant="caption" tone="muted">
      The host authorizes reveal and controls clipboard, export and screenshot protection.
    </NKText>
  </View></Card>;
}
export function RecoveryCodeBackup({ codes, revealed, onRevealRequest, onHide,
  onCopyAll, onSaveSecurely, acknowledged, onAcknowledgedChange }: {
  codes: readonly string[]; revealed: boolean;
  onRevealRequest?: () => void; onHide?: () => void;
  onCopyAll?: (codes: readonly string[]) => void | Promise<void>;
  onSaveSecurely?: (codes: readonly string[]) => void | Promise<void>;
  acknowledged: boolean; onAcknowledgedChange: (value: boolean) => void;
}) {
  const t = useNativeKitTheme();
  return <View style={{ gap: t.spacing.md }}>
    <RecoveryCodeGrid codes={codes} revealed={revealed} onRevealRequest={onRevealRequest}
      onHide={onHide} onCopyAll={onCopyAll} onSaveSecurely={onSaveSecurely} />
    <Pressable accessibilityRole="checkbox" accessibilityLabel="I saved my recovery codes"
      accessibilityState={{ checked: acknowledged }} onPress={() => onAcknowledgedChange(!acknowledged)}
      style={{ flexDirection: "row", alignItems: "center", minHeight: 48, gap: t.spacing.sm }}>
      <NKText tone={acknowledged ? "success" : "muted"}>{acknowledged ? "☑" : "□"}</NKText>
      <NKText variant="label" style={{ flex: 1 }}>I securely saved my recovery codes</NKText>
    </Pressable>
  </View>;
}
export function CodeVerificationCard({ title = "Verify your code", description, value,
  onChange, length = 6, error, busy, onVerify }: {
  title?: string; description?: string; value: string; onChange: (value: string) => void;
  length?: number; error?: string; busy?: boolean; onVerify: (code: string) => void | Promise<void>;
}) {
  const t = useNativeKitTheme();
  return <Card level="raised"><View style={{ gap: t.spacing.md }}>
    <NKText variant="heading">{title}</NKText>
    {description ? <NKText tone="muted">{description}</NKText> : null}
    <TOTPInput value={value} onChange={onChange} length={length} error={error} disabled={busy} />
    <Button loading={busy} disabled={value.length !== length}
      onPress={() => { void onVerify(value); }}>Verify code</Button>
  </View></Card>;
}
