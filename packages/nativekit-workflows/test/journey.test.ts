import assert from "node:assert/strict";
import test from "node:test";
import { validateJourney, resolveNextStep, validateDraft, confirmOperation } from "../src/journey";

const journey = { version: 2, start: "begin", nodes: [
  { id: "begin", label: "Begin", next: "basic", branches: [{ when: "advanced", next: "advanced" }] },
  { id: "basic", label: "Basic", terminal: true },
  { id: "advanced", label: "Advanced", terminal: true },
] };
test("conditional journey resolves branch without mutating schema", () => {
  assert.deepEqual(validateJourney(journey), []);
  assert.equal(resolveNextStep(journey, "begin")?.id, "basic");
  assert.equal(resolveNextStep(journey, "begin", "advanced")?.id, "advanced");
  assert.equal(resolveNextStep(journey, "basic"), null);
});
test("invalid draft version and missing graph target fail validation", () => {
  assert.equal(validateDraft({ workflowId: "w", schemaVersion: 1,
    currentStepId: "begin", values: {}, updatedAt: "now" }, journey).valid, false);
  assert.ok(validateJourney({ version: 1, start: "start", nodes: [
    { id: "start", label: "Start", next: "missing" },
  ] }).length > 0);
});
test("confirmation requires server revision", () => {
  const snapshot = { state: "requesting" as const, workflow: "in_progress" as const };
  assert.throws(() => confirmOperation(snapshot, ""));
  assert.equal(confirmOperation(snapshot, "rev-42").state, "confirmed");
});

test("journey validation rejects cycles and unreachable branches", () => {
  const errors = validateJourney({ version: 1, start: "a", nodes: [
    { id: "a", label: "A", next: "b" },
    { id: "b", label: "B", next: "a" },
    { id: "orphan", label: "Orphan", terminal: true },
  ] });
  assert.ok(errors.some((error) => error.includes("Cycle detected")));
  assert.ok(errors.some((error) => error.includes("Unreachable step")));
});
