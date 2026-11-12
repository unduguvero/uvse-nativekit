import assert from "node:assert/strict";
import test from "node:test";
import { upsertToast, patchToast, toastLifetime } from "../src/utils/toast-utils";

const a = { id: 1, key: "upload", message: "Uploading", tone: "loading" as const, createdAt: 1 };
const b = { id: 1, key: "upload", message: "Completed", tone: "success" as const, createdAt: 2 };
test("deduped upload replaces queued toast and preserves one slot", () => {
  const queue = upsertToast([a], b, 3);
  assert.equal(queue.length, 1);
  assert.equal(queue[0]?.message, "Completed");
});
test("patch promotes pending loading toast to success", () => {
  const updated = patchToast([a], 1, { message: "Success", tone: "success" });
  assert.equal(updated[0]?.tone, "success");
  assert.equal(a.message, "Uploading");
});
test("loading stays until explicit update or dismissal", () => {
  assert.equal(toastLifetime(a), 0);
  assert.equal(toastLifetime(b), 4500);
});
