import assert from "node:assert/strict";
import test from "node:test";
import { motionPresentation } from "../src/state";

test("success is a one-shot state, loading is a loop", () => {
  assert.deepEqual(motionPresentation("success"), { label: "Completed", tone: "success", loop: false });
  assert.equal(motionPresentation("loading").loop, true);
  assert.equal(motionPresentation("error").tone, "danger");
});
