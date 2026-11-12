import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { resolveStateIcon } from "../src/icon-state";

test("normal icon is rendered when the control is inactive", () => {
  const normal = { name: "bell-outline" };
  const selected = { name: "bell-ring" };
  assert.equal(resolveStateIcon(normal, selected, false), normal);
});

test("active icon replaces the normal icon only when selected", () => {
  const normal = "home-outline";
  const filled = "home";
  assert.equal(resolveStateIcon(normal, filled, true), filled);
  assert.equal(resolveStateIcon(normal, filled, false), normal);
});

test("unspecified alternate icon preserves the original", () => {
  const icon = Symbol("navigation-icon");
  assert.equal(resolveStateIcon(icon, undefined, true), icon);
  assert.equal(resolveStateIcon(icon, undefined, false), icon);
});

test("explicitly configured falsy alternate icon remains intentional", () => {
  assert.equal(resolveStateIcon("outline", "", true), "");
});

test("state-aware button uses accessible selected state and a 44-point hit target", () => {
  const src = readFileSync(new URL("../src/index.tsx", import.meta.url), "utf8");
  assert.match(src, /export function StateIconButton/);
  assert.match(src, /accessibilityState=\{\{ selected: active, disabled \}\}/);
  assert.match(src, /minWidth: 44, minHeight: 44/);
  assert.match(src, /activeAccessibilityLabel/);
});

test("Ionicons adapter supports different outline/filled names", () => {
  const src = readFileSync(new URL("../src/ionicons.tsx", import.meta.url), "utf8");
  assert.match(src, /activeName\?: IoniconName/);
  assert.match(src, /resolveStateIcon\(name, activeName, active\)/);
});
