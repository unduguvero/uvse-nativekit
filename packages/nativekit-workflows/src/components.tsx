import React from "react";
import { Pressable } from "react-native";
import { Box as View } from "@uvse/nativekit/ui/box";
import { Button, Card, NKText, ProgressBar, StatusBadge, useNativeKitTheme } from "@uvse/nativekit";
import type { WorkflowStatus } from "./machine";
import { workflowLabel } from "./machine";
import type { WizardStep } from "./useWizard";

export function Stepper({
  steps, currentIndex, completed = [], vertical = false, onSelect,
}: {
  steps: readonly Pick<WizardStep, "id" | "label" | "description">[];
  currentIndex: number; completed?: readonly string[];
  vertical?: boolean; onSelect?: (index: number) => void;
}) {
  const t = useNativeKitTheme();
  return <View className="gap-3" style={{ flexDirection: vertical ? "column" : "row", gap: t.spacing.sm }}>
    {steps.map((step, i) => {
      const isDone = completed.includes(step.id);
      const active = currentIndex === i;
      return <Pressable key={step.id} disabled={!onSelect || i > currentIndex}
        accessibilityRole="button"
        accessibilityLabel={"Step " + (i + 1) + " of " + steps.length + ": " + step.label}
        accessibilityState={{ selected: active, disabled: !onSelect || i > currentIndex }}
        onPress={() => onSelect?.(i)}
        style={{ flex: vertical ? undefined : 1, flexDirection: vertical ? "row" : "column",
          alignItems: "center", gap: 6, paddingVertical: 6 }}>
        <View style={{ width: 32, height: 32, borderRadius: 16,
          backgroundColor: active ? t.colors.primary : isDone ? t.colors.secondary : t.colors.inset,
          borderWidth: 1, borderColor: active ? t.colors.primary : t.colors.border,
          alignItems: "center", justifyContent: "center" }}>
          <NKText variant="label" style={{ color: active ? t.colors.onPrimary
            : isDone ? t.colors.onSecondary : t.colors.muted }}>
            {isDone ? "✓" : String(i + 1)}
          </NKText>
        </View>
        <View style={{ alignItems: vertical ? "flex-start" : "center", flexShrink: 1 }}>
          <NKText variant="caption" style={{ fontWeight: active ? "700" : "400", textAlign: "center" }}>{step.label}</NKText>
          {vertical && step.description ? <NKText variant="caption" tone="muted">{step.description}</NKText> : null}
        </View>
      </Pressable>;
    })}
  </View>;
}

export function WizardPanel({
  steps, index, completed, busy, error, onBack, onNext, onSelect, children,
}: {
  steps: readonly WizardStep[]; index: number; completed: readonly string[]; busy: boolean;
  error: string | null; onBack: () => void; onNext: () => void; onSelect?: (index: number) => void;
  children: React.ReactNode;
}) {
  const t = useNativeKitTheme();
  return <Card level="raised">
    <View className="gap-5" style={{ gap: t.spacing.lg }}>
      <Stepper steps={steps} currentIndex={index} completed={completed} onSelect={onSelect} />
      <ProgressBar value={completed.length} max={steps.length} showValue label="Onboarding progress" />
      {children}
      {error ? <NKText tone="danger" accessibilityRole="alert">{error}</NKText> : null}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Button variant="outline" disabled={busy || index === 0} onPress={onBack}>Back</Button>
        <Button loading={busy} onPress={onNext}>
          {index === steps.length - 1 ? "Complete" : "Continue"}
        </Button>
      </View>
    </View>
  </Card>;
}

export function OnboardingChecklist({
  items, onSelect,
}: { items: readonly { id: string; label: string; done: boolean; detail?: string }[];
  onSelect?: (id: string) => void;
}) {
  const t = useNativeKitTheme();
  return <View className="gap-3" style={{ gap: t.spacing.sm }}>
    <ProgressBar label="Setup readiness" value={items.filter((i) => i.done).length}
      max={items.length} showValue />
    {items.map((item) => <Pressable key={item.id} disabled={!onSelect} onPress={() => onSelect?.(item.id)}
      accessibilityRole="button" accessibilityState={{ checked: item.done }}
      style={{ padding: t.spacing.md, backgroundColor: t.colors.surface,
        borderRadius: t.radius.md, borderWidth: 1, borderColor: t.colors.border,
        flexDirection: "row", alignItems: "center", gap: t.spacing.sm }}>
      <NKText tone={item.done ? "success" : "muted"}>{item.done ? "✓" : "○"}</NKText>
      <View style={{ flex: 1 }}>
        <NKText variant="label">{item.label}</NKText>
        {item.detail ? <NKText variant="caption" tone="muted">{item.detail}</NKText> : null}
      </View>
    </Pressable>)}
  </View>;
}

export function WorkflowStatusCard({ title, status, detail }: {
  title: string; status: WorkflowStatus; detail?: string;
}) {
  const tone = status === "completed" ? "success"
    : status === "failed" || status === "rejected" ? "danger"
      : status === "blocked" || status === "awaiting_approval" ? "warning" : "info";
  return <Card level="raised">
    <View className="gap-3">
      <NKText variant="heading">{title}</NKText>
      <StatusBadge label={workflowLabel(status)} tone={tone} />
      {detail ? <NKText tone="muted">{detail}</NKText> : null}
    </View>
  </Card>;
}
