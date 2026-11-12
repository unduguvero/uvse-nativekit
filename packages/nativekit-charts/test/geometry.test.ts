import test from "node:test";
import assert from "node:assert/strict";
import { chartSummary, normalizedPoints } from "../src/geometry";
test("small data series produces stable finite coordinates", () => {
  const points = normalizedPoints([{ label: "A", value: 5 }], 300, 100);
  assert.equal(points.length, 1);
  assert.equal(points[0]?.x, 150);
  assert.ok(Number.isFinite(points[0]?.y));
});
test("empty and invalid series do not invent values", () => {
  assert.deepEqual(normalizedPoints([{ label: "A", value: NaN }], 100, 100), []);
  assert.equal(chartSummary([], "Sales"), "Sales: no data");
});
