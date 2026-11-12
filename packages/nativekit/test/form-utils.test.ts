import test from "node:test";
import assert from "node:assert/strict";
import { normalizeDecimalInput, normalizeDateInput, normalizeTimeInput, filterChoices, validateForm } from "../src/utils/form-utils";

test("numeric helper retains exact decimal-string semantics", () => {
  assert.equal(normalizeDecimalInput("KES 1,234.567", 2), "1234.56");
  assert.equal(normalizeDecimalInput("-0.05", 2, true), "-0.05");
  assert.equal(normalizeDecimalInput("12.9", 0), "12");
  assert.equal(normalizeDecimalInput("10..2", 2), "10.2");
});
test("date/time validation is strict", () => {
  assert.equal(normalizeDateInput("2026-02-29"), null);
  assert.equal(normalizeDateInput("2024-02-29"), "2024-02-29");
  assert.equal(normalizeTimeInput("24:00"), null);
  assert.equal(normalizeTimeInput("09:45"), "09:45");
});
test("case insensitive filter and field rules", () => {
  assert.equal(filterChoices([{ label: "Inventory" }, { label: "Sales" }], " inven ").length, 1);
  assert.deepEqual(validateForm({ email: "" }, { email: (v) => v ? null : "Required" }), { email: "Required" });
});
