import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { uvseBrandColors } from "../src/theme/uvse-brand";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const text = (relative: string) => readFileSync(join(root, relative), "utf8");
const manifest = JSON.parse(text("package.json"));

test("Gluestack source-first family entrypoints are packaged", () => {
  const families = ["button", "box", "card", "text", "input", "switch",
    "badge", "checkbox", "avatar", "progress", "modal", "tabs",
    "actionsheet", "select", "radio", "accordion", "toast",
    "skeleton", "drawer", "popover", "spinner", "textarea", "hstack", "vstack",
    "alert", "alert-dialog", "center", "divider", "fab", "flat-list",
    "form-control", "gluestack-ui-provider", "grid", "image", "link", "menu", "portal", "slider"];
  for (const family of families) {
    assert.ok(existsSync(join(root, "src", "ui", family, "index.tsx")),
      "Missing UI component family: " + family);
  }
  assert.ok(manifest.exports["./ui/*"]);
  assert.ok(manifest.exports["./components/*"]);
  assert.ok(manifest.exports["./providers"]);
  assert.ok(manifest.exports["./utils"]);
  assert.equal(manifest.version, "0.2.0-alpha.1");
});
test("NativeWind 5 and React Native CSS are an exact RC pair", () => {
  assert.equal(manifest.peerDependencies.nativewind, "5.0.0-rc.1");
  assert.equal(manifest.peerDependencies["react-native-css"], "3.1.0-rc.1");
  assert.ok(manifest.files.includes("styles.css"));
  assert.ok(manifest.sideEffects.includes("./styles.css"));
  assert.ok(!manifest.exports["./nativewind"]);
});
test("Tailwind v4 scans compiled output and reflects UVSE brand fallbacks", () => {
  const css = text("styles.css");
  assert.match(css, /@source "\.\/lib\/\*\*/);
  assert.match(css, /@source "\.\/src\/\*\*/);
  // Verify both light and dark fallbacks against the canonical copied tokens,
  // rather than hard-coding the former Classic Blue RGB value.
  const rgbChannels = (hex: string) =>
    [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16)).join(" ");
  for (const [name, cssVar, hex] of [
    ["UVSE light primary", "--primary", uvseBrandColors.emeraldGreen],
    ["UVSE light background", "--background", uvseBrandColors.whiteChalk],
    ["UVSE dark primary", "--primary", uvseBrandColors.sneezeweeds],
    ["UVSE dark background", "--background", uvseBrandColors.blindForest],
  ] as const) {
    assert.ok(css.includes(`${cssVar}: ${rgbChannels(hex)};`),
      `Missing ${name} fallback in NativeWind stylesheet`);
  }
  assert.match(css, /--color-primary:/);
});

test("Unified provider synchronizes colors and feedback", () => {
  const code = text("src/providers/ui-provider.tsx");
  assert.match(code, /vars\(/);
  assert.match(code, /GluestackUIProvider/);
  assert.match(code, /ToastProvider/);
  assert.match(code, /--primary/);
});
test("Foundational composites use source-first primitives", () => {
  for (const [file, expected] of [
    ["src/components/buttons/button.tsx", "../../ui/button"],
    ["src/components/layouts/surface.tsx", "../../ui/card"],
    ["src/components/inputs/inputs.tsx", "../../ui/input"],
    ["src/components/data-display/data.tsx", "../../ui/badge"],
    ["src/components/people/polish.tsx", "../../ui/avatar"],
  ]) assert.ok(text(file).includes(expected), file + " must import " + expected);
});
test("Button selection groups, commands and primitive grouping have distinct names", () => {
  const groups = text("src/components/buttons/groups.tsx");
  const barrel = text("src/components/buttons/index.ts");
  const root = text("src/index.ts");
  assert.match(groups, /export function ToggleGroup/);
  assert.match(groups, /export function ActionGroup/);
  assert.match(groups, /onValuesChange/);
  assert.match(groups, /<Button key=\{a\.id\}/);
  assert.match(barrel, /export \* from '\.\/groups'/);
  assert.match(root, /ButtonGroup as PrimitiveButtonGroup/);
});
test("MIT attribution retained in published package", () => {
  assert.match(text("LICENSE.gluestack"), /MIT License/);
});
