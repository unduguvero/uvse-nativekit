import test from "node:test";
import assert from "node:assert/strict";
import { consentSummary, missingRequiredConsents } from "../src/components/identity/consent-model";

const choices = [
  { id: "privacy", title: "Privacy", version: "2026-01", required: true },
  { id: "marketing", title: "Marketing", version: "2026-02", required: false },
];
test("required consent needs explicit acceptance", () => {
  assert.deepEqual(missingRequiredConsents(choices, {}), ["privacy"]);
  assert.deepEqual(missingRequiredConsents(choices, { privacy: true }), []);
  assert.deepEqual(missingRequiredConsents(choices, { privacy: false, marketing: true }), ["privacy"]);
});
test("summaries preserve versions without creating fake evidence", () => {
  const result = consentSummary(choices, { privacy: true });
  assert.deepEqual(result[0], { id: "privacy", version: "2026-01", accepted: true, required: true });
  assert.equal(result[1]?.accepted, false);
});
