import test from "node:test";
import assert from "node:assert/strict";
import { describeProgress, describeStep } from "../src/labels";
test("progress announcements never exceed valid limits", () => {
  assert.equal(describeProgress(200, 100, "Upload"), "Upload: 100 percent");
  assert.equal(describeProgress(NaN, 0), "Progress: 0 percent");
});
test("steps are bounded and announced with labels", () => {
  assert.equal(describeStep(9, 3, "Review"), "Step 3 of 3: Review");
});
