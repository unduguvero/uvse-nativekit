import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = readFileSync(
  new URL("../src/components/inputs/inputs.tsx", import.meta.url),
  "utf8",
);

test("PasswordField disables its reveal control with the input", () => {
  assert.match(source, /accessibilityState=\{\{ expanded: visible, disabled: props\.editable === false \}\}/);
  assert.match(source, /disabled=\{props\.editable === false\}/);
  assert.match(source, /style=\{\{minHeight:44,minWidth:44/);
});
