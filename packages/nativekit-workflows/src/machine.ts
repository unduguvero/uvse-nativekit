/** Pure transition logic; business authorization always belongs to the consuming service. */
export type WorkflowStatus = "not_started" | "draft" | "in_progress" | "pending_sync"
  | "awaiting_approval" | "blocked" | "paused" | "completed" | "failed"
  | "rejected" | "cancelled";
export interface WorkflowRecord {
  id: string;
  status: WorkflowStatus;
  revision: number;
  updatedAt: string;
  error?: string;
}
export const transitions: Readonly<Record<WorkflowStatus, readonly WorkflowStatus[]>> = {
  not_started: ["draft", "in_progress", "cancelled"],
  draft: ["in_progress", "pending_sync", "cancelled"],
  in_progress: ["draft", "pending_sync", "awaiting_approval", "blocked", "paused", "completed", "failed", "cancelled"],
  pending_sync: ["in_progress", "failed", "cancelled"],
  awaiting_approval: ["in_progress", "completed", "rejected", "cancelled"],
  blocked: ["in_progress", "paused", "cancelled"],
  paused: ["in_progress", "cancelled"],
  completed: [],
  failed: ["in_progress", "cancelled"],
  rejected: ["in_progress", "cancelled"],
  cancelled: [],
};
export function canTransition(from: WorkflowStatus, to: WorkflowStatus): boolean {
  return transitions[from].includes(to);
}
export function transitionWorkflow(
  record: WorkflowRecord, next: WorkflowStatus, timestamp: string,
  error?: string,
): WorkflowRecord {
  if (!canTransition(record.status, next)) {
    throw new Error("Invalid workflow transition: " + record.status + " → " + next);
  }
  return { ...record, status: next, revision: record.revision + 1,
    updatedAt: timestamp, error: next === "failed" ? error : undefined };
}
export function workflowLabel(status: WorkflowStatus): string {
  return status.replaceAll("_", " ").replace(/^./, (char) => char.toUpperCase());
}
export function isTerminal(status: WorkflowStatus): boolean {
  return status === "completed" || status === "cancelled";
}
