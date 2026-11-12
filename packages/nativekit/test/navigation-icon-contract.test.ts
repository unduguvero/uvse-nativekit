import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../src/components/navigation/navigation.tsx", import.meta.url), "utf8");
const controls = readFileSync(new URL("../src/components/buttons/button.tsx", import.meta.url), "utf8");

test("Tabs and NavigationBar render normal/selected icon based on route state", () => {
  assert.match(source, /activeIcon\?: NavigationIcon/);
  assert.match(source, /renderNavigationIcon\(item, selected\)/);
  assert.match(source, /typeof chosen === "function" \? chosen\(active\) : chosen/);
  assert.match(source, /accessibilityState=\{\{ selected/);
});

test("Core Button does not overwrite caller accessibility state", () => {
  assert.match(controls, /accessibilityState=\{\{ \.\.\.accessibilityState, disabled: busy/);
});
