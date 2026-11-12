import React, { useEffect, useState } from "react";
import { Modal } from "react-native";
import { Box as View } from "@uvse/nativekit/ui/box";
import { Button, Card, NKText, ProgressBar, StateView, Timeline, useNativeKitTheme } from "@uvse/nativekit";
import type { WorkflowDraft } from "./journey";
import type { WorkflowStatus } from "./machine";
import { workflowLabel } from "./machine";

export function ResumePrompt({ draft, onResume, onDiscard, busy = false }: {
  draft: WorkflowDraft; onResume: (draft: WorkflowDraft) => void | Promise<void>;
  onDiscard: (workflowId: string) => void | Promise<void>; busy?: boolean;
}) {
  const t = useNativeKitTheme();
  return <Card level="raised"><View className="gap-4" style={{ gap: t.spacing.md }}>
    <NKText variant="heading">Resume your progress?</NKText>
    <NKText tone="muted">A saved draft was found from {draft.updatedAt}.</NKText>
    <NKText variant="caption">Current step: {draft.currentStepId}</NKText>
    <View style={{ flexDirection: "row", gap: t.spacing.sm }}>
      <Button variant="outline" disabled={busy} onPress={() => { void onDiscard(draft.workflowId); }}>Discard</Button>
      <Button disabled={busy} onPress={() => { void onResume(draft); }}>Continue</Button>
    </View>
  </View></Card>;
}
export type TourSlide = {
  id: string; title: string; description: string; illustration?: React.ReactNode;
};
export function OnboardingCarousel({ slides, onDone, onSkip }: {
  slides: readonly TourSlide[]; onDone: () => void; onSkip?: () => void;
}) {
  const t = useNativeKitTheme();
  const [index, setIndex] = useState(0);
  const current = slides[Math.min(index, slides.length - 1)];
  if (!current) return null;
  return <View className="items-center gap-5" style={{ gap: t.spacing.lg }}>
    {current.illustration ? <View style={{ minHeight: 140 }}>{current.illustration}</View> : null}
    <NKText variant="heading" style={{ textAlign: "center" }}>{current.title}</NKText>
    <NKText tone="muted" style={{ textAlign: "center" }}>{current.description}</NKText>
    <ProgressBar value={index + 1} max={slides.length} label="Onboarding" showValue />
    <View style={{ flexDirection: "row", gap: t.spacing.md }}>
      {onSkip ? <Button variant="ghost" onPress={onSkip}>Skip</Button> : null}
      {index > 0 ? <Button variant="outline" onPress={() => setIndex(index - 1)}>Back</Button> : null}
      <Button onPress={() => index === slides.length - 1 ? onDone() : setIndex(index + 1)}>
        {index === slides.length - 1 ? "Finish" : "Next"}
      </Button>
    </View>
  </View>;
}
/** Introductory guided tour. Target-spotlight tours remain a separate future capability. */
export function GuidedTour({ visible, slides, onClose }: {
  visible: boolean; slides: readonly TourSlide[]; onClose: () => void;
}) {
  const t = useNativeKitTheme();
  return <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
    <View className="flex-1 justify-center p-5" style={{ backgroundColor: t.colors.overlay }}>
      <Card level="floating"><OnboardingCarousel slides={slides} onDone={onClose} onSkip={onClose} /></Card>
    </View>
  </Modal>;
}
export type WorkflowEvent = {
  id: string; title: string; description?: string; at?: string;
  status?: "complete" | "active" | "pending" | "failed";
};
export function WorkflowTimeline({ events }: { events: readonly WorkflowEvent[] }) {
  return <Timeline events={events.map((event) => ({
    id: event.id, title: event.title, description: event.description,
    date: event.at, status: event.status,
  }))} />;
}
export function ApprovalPanel({ title, status, description, onApprove, onReject, pending = false }: {
  title: string; status: WorkflowStatus; description?: string;
  onApprove?: () => void | Promise<void>; onReject?: () => void | Promise<void>;
  pending?: boolean;
}) {
  const t = useNativeKitTheme();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const act = async (action: () => void | Promise<void>) => {
    if (busy || pending) return;
    setBusy(true); setError(null);
    try { await action(); } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to submit approval");
    } finally { setBusy(false); }
  };
  return <Card level="raised">
    <View className="gap-4" style={{ gap: t.spacing.md }}>
      <NKText variant="heading">{title}</NKText>
      <NKText tone="muted">{description ?? workflowLabel(status)}</NKText>
      {error ? <NKText tone="danger" accessibilityRole="alert">{error}</NKText> : null}
      {status === "awaiting_approval" ? <View style={{ flexDirection: "row", gap: t.spacing.sm }}>
        {onReject ? <Button variant="outline" disabled={busy || pending}
          onPress={() => { void act(onReject); }}>Reject</Button> : null}
        {onApprove ? <Button loading={busy || pending}
          onPress={() => { void act(onApprove); }}>Approve</Button> : null}
      </View> : <StateView state={status === "completed" ? "success" : status === "failed" ? "error" : "empty"}
        title={workflowLabel(status)} />}
    </View>
  </Card>;
}
export type JobStatus = "queued" | "running" | "paused" | "completed" | "failed" | "cancelled";
export function JobProgressCard({ title, status, completed, total, error, onRetry, onCancel }: {
  title: string; status: JobStatus; completed: number; total: number;
  error?: string; onRetry?: () => void; onCancel?: () => void;
}) {
  const t = useNativeKitTheme();
  return <Card level="raised"><View style={{ gap: t.spacing.md }}>
    <NKText variant="heading">{title}</NKText>
    <NKText tone="muted">Status: {status}</NKText>
    <ProgressBar value={completed} max={total} label="Processed items" showValue />
    <NKText variant="caption" tone="muted">{completed} of {total} processed</NKText>
    {error ? <NKText tone="danger">{error}</NKText> : null}
    <View style={{ flexDirection: "row", gap: t.spacing.sm }}>
      {onRetry && status === "failed" ? <Button onPress={onRetry}>Retry</Button> : null}
      {onCancel && (status === "queued" || status === "running" || status === "paused")
        ? <Button variant="outline" onPress={onCancel}>Cancel</Button> : null}
    </View>
  </View></Card>;
}
