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

test("Dock navigation uses equal tab sizing and a rounded full-item selected background", () => {
  const dock = source.slice(source.indexOf("/** Equal-sized bottom navigation"));
  assert.ok(dock.startsWith("/** Equal-sized bottom navigation"), "Dock contract must exist");
  assert.doesNotMatch(dock, /prominentKey|prominentColor|translateY|width: 58|height: 58/,
    "Center item must not be oversized or translated above the navbar");
  assert.match(dock, /minHeight: dock \? 68 : 48/,
    "Every dock destination must share the same touch height");
  assert.match(dock, /borderRadius: dock \? t\.radius\.lg : t\.radius\.md/,
    "Selected destination needs a rounded container");
  assert.match(dock, /backgroundColor: selected \? t\.colors\.secondary : "transparent"/,
    "Selection background must be applied at the Pressable level");
  const item = dock.slice(dock.indexOf("return <Pressable"), dock.indexOf("</Pressable>") + "</Pressable>".length);
  assert.ok(item.indexOf("backgroundColor: selected") < item.indexOf("{glyph}"));
  // accessibilityLabel={item.label} appears before the icon; target only the
  // visible NKText content so this assertion checks the rendered tab order.
  const visibleLabel = item.indexOf(">{item.label}</NKText>");
  assert.notEqual(visibleLabel, -1, "Dock must render its label inside the selected Pressable");
  assert.ok(item.indexOf("{glyph}") < visibleLabel,
    "Dock icon must precede the visible text label");
  assert.doesNotMatch(item, /backgroundColor: dock && selected/,
    "Selection must not be limited to the glyph container");
});
