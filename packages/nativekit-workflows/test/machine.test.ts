import test from "node:test";
import assert from "node:assert/strict";
import { canTransition, isTerminal, transitionWorkflow, workflowLabel } from "../src/machine";

test("workflow permits approved route but rejects invalid terminal mutation", () => {
  const initial = { id: "a", status: "in_progress" as const, revision: 0, updatedAt: "t1" };
  const pending = transitionWorkflow(initial, "awaiting_approval", "t2");
  assert.equal(pending.revision, 1);
  assert.equal(transitionWorkflow(pending, "completed", "t3").status, "completed");
  assert.throws(() => transitionWorkflow({ ...pending, status: "completed" }, "in_progress", "t4"));
});
test("workflow reporting is deterministic", () => {
  assert.equal(workflowLabel("pending_sync"), "Pending sync");
  assert.equal(isTerminal("cancelled"), true);
  assert.equal(canTransition("failed", "in_progress"), true);
  assert.equal(canTransition("not_started", "completed"), false);
});
