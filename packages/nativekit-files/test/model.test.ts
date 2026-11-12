import assert from "node:assert/strict";
import test from "node:test";
import { aggregateUploadProgress, formatFileSize, validateFileDescriptors } from "../src/model";

test("metadata validator rejects duplicate, oversize, invalid and excess files", () => {
  const files = [
    { id: "a", name: "a.pdf", sizeBytes: 10, mimeType: "application/pdf" },
    { id: "a", name: "copy.pdf", sizeBytes: 10, mimeType: "application/pdf" },
    { id: "b", name: "large.pdf", sizeBytes: 201, mimeType: "application/pdf" },
    { id: "c", name: "image.png", sizeBytes: 40, mimeType: "image/png" },
  ];
  const result = validateFileDescriptors(files, { maxCount: 1, maxSizeBytes: 200,
    allowedMimeTypes: ["application/pdf"] });
  assert.deepEqual(result.accepted.map((x) => x.id), ["a"]);
  assert.deepEqual(result.rejected.map((x) => x.code), ["duplicate", "too_large", "unsupported_type"]);
});
test("progress separates confirmed completion from processing", () => {
  const files = [
    { id: "a", name: "a", sizeBytes: 1, state: "completed" as const, progress: 1 },
    { id: "b", name: "b", sizeBytes: 1, state: "processing" as const, progress: 1 },
  ];
  const result = aggregateUploadProgress(files);
  assert.equal(result.completed, 1);
  assert.equal(result.active, 1);
  assert.equal(result.progress, 1);
});
test("file size shows sensible units and unknown values", () => {
  assert.equal(formatFileSize(1024), "1.0 KB");
  assert.equal(formatFileSize(Number.NaN), "Unknown size");
});
