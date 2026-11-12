import React, { useState } from "react";
import { View } from "react-native";
import { Button, NKText, useToast } from "@uvse/nativekit";
import {
  ApprovalPanel, GuidedTour, JobProgressCard, ResumePrompt,
  WorkflowTimeline, type WorkflowDraft,
} from "@uvse/nativekit-workflows";

const slides = [
  { id: "intro", title: "Welcome", description: "A reusable introduction for new users." },
  { id: "next", title: "Organize your work", description: "Guide users step-by-step, with accessible navigation." },
  { id: "finish", title: "You're ready", description: "The app supplies the actual completion result." },
];
const sampleDraft: WorkflowDraft = {
  workflowId: "example", schemaVersion: 1, currentStepId: "security",
  updatedAt: "2026-11-11", values: { example: "placeholder" },
};
export function WorkflowGallery() {
  const [tourOpen, setTourOpen] = useState(false);
  const [draft, setDraft] = useState<WorkflowDraft | null>(sampleDraft);
  const [approval, setApproval] = useState<"awaiting_approval" | "completed" | "rejected">("awaiting_approval");
  const [job, setJob] = useState<"failed" | "running" | "completed">("failed");
  const { notify } = useToast();
  return <View style={{ gap: 20 }}>
    <NKText variant="heading">Advanced workflow patterns</NKText>
    <Button onPress={() => setTourOpen(true)}>Launch onboarding tour</Button>
    <GuidedTour visible={tourOpen} slides={slides} onClose={() => setTourOpen(false)} />
    {draft ? <ResumePrompt draft={draft}
      onResume={() => { notify({ tone: "info", message: "Example draft resumed" }); setDraft(null); }}
      onDiscard={() => setDraft(null)} /> : null}
    <ApprovalPanel title="Example approval" status={approval}
      description="Server confirmation is required in real applications."
      onApprove={() => setApproval("completed")}
      onReject={() => setApproval("rejected")} />
    <JobProgressCard title="Illustrative batch import" status={job}
      completed={job === "completed" ? 100 : 34} total={100}
      error={job === "failed" ? "Some records require review." : undefined}
      onRetry={() => setJob("running")} onCancel={() => setJob("failed")} />
    <Button variant="outline" onPress={() => setJob("completed")}>Mark example job complete</Button>
    <WorkflowTimeline events={[
      { id: "start", title: "Draft started", at: "09:00", status: "complete" },
      { id: "request", title: "Submitted for review", at: "09:15", status: "complete" },
      { id: "decision", title: "Approval pending", status: "active" },
    ]} />
  </View>;
}
