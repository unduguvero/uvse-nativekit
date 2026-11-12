import type { WorkflowStatus } from "./machine";

/** Serializable schema. No closures or backend-specific data inside the definition. */
export type JourneyNode = {
  id: string; label: string; description?: string;
  next?: string;
  branches?: readonly { when: string; next: string }[];
  terminal?: boolean;
};
export type JourneyDefinition = { version: number; start: string; nodes: readonly JourneyNode[] };
export type JourneyValues = Readonly<Record<string, string | boolean | number | null>>;
export function validateJourney(definition: JourneyDefinition): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const node of definition.nodes) {
    if (!node.id.trim()) errors.push("Node id must not be empty");
    if (ids.has(node.id)) errors.push("Duplicate journey step: " + node.id);
    ids.add(node.id);
  }
  if (!ids.has(definition.start)) errors.push("Missing start step: " + definition.start);
  for (const node of definition.nodes) {
    const targets = [...(node.next ? [node.next] : []), ...(node.branches?.map((b) => b.next) ?? [])];
    for (const target of targets) if (!ids.has(target)) errors.push(node.id + ": unknown next step " + target);
    if (node.terminal && targets.length > 0) errors.push(node.id + ": terminal step cannot have next");
  }
  // Reject unexpected loops and unreachable steps before rendering a journey.
  const graph = new Map(definition.nodes.map((n) => [n.id, n]));
  const visited = new Set<string>();
  const path = new Set<string>();
  const walk = (id: string): void => {
    if (path.has(id)) { errors.push("Cycle detected at step " + id); return; }
    if (visited.has(id)) return;
    const node = graph.get(id);
    if (!node) return;
    path.add(id);
    for (const target of [...(node.next ? [node.next] : []),
      ...(node.branches?.map((b) => b.next) ?? [])]) walk(target);
    path.delete(id);
    visited.add(id);
  };
  walk(definition.start);
  for (const id of graph.keys()) if (!visited.has(id)) errors.push("Unreachable step: " + id);
  return errors;
}
/** Pure branch resolution; caller supplies a selection key for conditional routes. */
export function resolveNextStep(definition: JourneyDefinition, currentId: string,
  branchKey?: string): JourneyNode | null {
  const node = definition.nodes.find((n) => n.id === currentId);
  if (!node) throw new Error("Unknown journey step: " + currentId);
  const target = (branchKey ? node.branches?.find((b) => b.when === branchKey)?.next : undefined) ?? node.next;
  if (!target) return null;
  return definition.nodes.find((n) => n.id === target) ?? null;
}
export type WorkflowDraft = {
  workflowId: string; schemaVersion: number; currentStepId: string;
  values: JourneyValues; updatedAt: string; serverRevision?: string;
};
export interface DraftStorageAdapter {
  load: (workflowId: string) => Promise<WorkflowDraft | null>;
  save: (draft: WorkflowDraft) => Promise<void>;
  remove: (workflowId: string) => Promise<void>;
}
export function validateDraft(draft: WorkflowDraft, definition: JourneyDefinition):
  { valid: true } | { valid: false; reason: string } {
  if (draft.schemaVersion !== definition.version) return { valid: false, reason: "version_mismatch" };
  if (!definition.nodes.some((n) => n.id === draft.currentStepId))
    return { valid: false, reason: "unknown_step" };
  return { valid: true };
}
export type OperationState = "idle" | "requesting" | "pending_sync" | "confirmed"
  | "failed" | "cancelled";
export type OperationSnapshot = {
  state: OperationState; workflow: WorkflowStatus; correlationId?: string;
  serverRevision?: string; error?: string;
};
/** UI state is not authorization. A confirmed operation requires backend evidence. */
export function confirmOperation(snapshot: OperationSnapshot, serverRevision: string): OperationSnapshot {
  if (!serverRevision.trim()) throw new Error("Server revision is required");
  return { ...snapshot, state: "confirmed", serverRevision, error: undefined };
}
