import React from "react";
import { View } from "react-native";
import { CheckboxField } from "../inputs/choices";
import { Link } from "./links";
import { useNativeKitTheme } from "../../providers/provider";
import { Card, NKText } from "../layouts/surface";
import { missingRequiredConsents, type ConsentChoice, type ConsentSelection } from "./consent-model";

export function ConsentCheckbox({ choice, checked, onChange, onViewPolicy, error,
  disabled }: {
  choice: ConsentChoice; checked: boolean; onChange: (accepted: boolean) => void;
  onViewPolicy?: (choice: ConsentChoice) => void; error?: string; disabled?: boolean;
}) {
  const t = useNativeKitTheme();
  return <View style={{ gap: t.spacing.xs }}>
    <CheckboxField label={choice.title} description={choice.description}
      checked={checked} onChange={onChange} disabled={disabled} />
    <View style={{ paddingLeft: 30 }}>
      <NKText variant="caption" tone="muted">
        {choice.required ? "Required" : "Optional"} · Version {choice.version}
      </NKText>
      {onViewPolicy && choice.url ? <Link label="Read policy" onPress={() => onViewPolicy(choice)} /> : null}
    </View>
    {error ? <NKText variant="caption" tone="danger" accessibilityRole="alert">{error}</NKText> : null}
  </View>;
}
export function ConsentGroup({ choices, selection, onSelectionChange, onViewPolicy,
  showErrors = false, disabled }: {
  choices: readonly ConsentChoice[]; selection: ConsentSelection;
  onSelectionChange: (selection: ConsentSelection) => void;
  onViewPolicy?: (choice: ConsentChoice) => void;
  showErrors?: boolean; disabled?: boolean;
}) {
  const t = useNativeKitTheme();
  const missing = showErrors ? missingRequiredConsents(choices, selection) : [];
  return <View style={{ gap: t.spacing.md }}>
    {choices.map((choice) => <ConsentCheckbox key={choice.id} choice={choice}
      checked={!!selection[choice.id]} disabled={disabled}
      onChange={(accepted) => onSelectionChange({ ...selection, [choice.id]: accepted })}
      onViewPolicy={onViewPolicy}
      error={missing.includes(choice.id) ? "Acceptance is required to continue." : undefined} />)}
  </View>;
}
export function PrivacyPolicyAcceptance({ policyVersion, policyUrl, accepted,
  onAcceptedChange, onOpenPolicy, error }: {
  policyVersion: string; policyUrl: string; accepted: boolean;
  onAcceptedChange: (value: boolean) => void; onOpenPolicy: (url: string) => void;
  error?: string;
}) {
  return <ConsentCheckbox choice={{
    id: "privacy", title: "I have read and accept the Privacy Policy",
    version: policyVersion, required: true, url: policyUrl,
  }} checked={accepted} onChange={onAcceptedChange}
    onViewPolicy={() => onOpenPolicy(policyUrl)} error={error} />;
}
export function TermsAcceptance({ termsVersion, termsUrl, accepted,
  onAcceptedChange, onOpenTerms, error }: {
  termsVersion: string; termsUrl: string; accepted: boolean;
  onAcceptedChange: (value: boolean) => void; onOpenTerms: (url: string) => void;
  error?: string;
}) {
  return <ConsentCheckbox choice={{
    id: "terms", title: "I have read and accept the Terms of Service",
    version: termsVersion, required: true, url: termsUrl,
  }} checked={accepted} onChange={onAcceptedChange}
    onViewPolicy={() => onOpenTerms(termsUrl)} error={error} />;
}
export function ConsentReviewCard({ choices, selection }: {
  choices: readonly ConsentChoice[]; selection: ConsentSelection;
}) {
  const t = useNativeKitTheme();
  return <Card level="surface"><View style={{ gap: t.spacing.sm }}>
    <NKText variant="heading">Consent summary</NKText>
    {choices.map((choice) => <View key={choice.id} style={{
      flexDirection: "row", gap: t.spacing.md, alignItems: "center",
    }}>
      <View style={{ flex: 1 }}>
        <NKText variant="label">{choice.title}</NKText>
        <NKText variant="caption" tone="muted">Version {choice.version}</NKText>
      </View>
      <NKText tone={selection[choice.id] ? "success" : "muted"} variant="caption">
        {selection[choice.id] ? "Accepted" : "Not accepted"}
      </NKText>
    </View>)}
    <NKText variant="caption" tone="muted">
      The host submits accepted policy versions; this UI is not proof of consent.
    </NKText>
  </View></Card>;
}
