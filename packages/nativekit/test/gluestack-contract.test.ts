import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const text = (relative: string) => readFileSync(join(root, relative), "utf8");
const manifest = JSON.parse(text("package.json"));

test("Gluestack source-first family entrypoints are packaged", () => {
  const families = ["button", "box", "card", "text", "input", "switch",
    "badge", "checkbox", "avatar", "progress", "modal", "tabs",
    "actionsheet", "select", "radio", "accordion", "toast",
    "skeleton", "drawer", "popover", "spinner", "textarea", "hstack", "vstack"];
  for (const family of families) {
    assert.ok(existsSync(join(root, "src", "ui", family, "index.tsx")),
      "Missing UI component family: " + family);
  }
  assert.ok(manifest.exports["./ui/*"]);
  assert.equal(manifest.version, "0.2.0-alpha.1");
});
test("NativeWind 5 and React Native CSS are an exact RC pair", () => {
  assert.equal(manifest.peerDependencies.nativewind, "5.0.0-rc.0");
  assert.equal(manifest.peerDependencies["react-native-css"], "3.1.0-rc.0");
  assert.ok(manifest.files.includes("styles.css"));
  assert.ok(manifest.sideEffects.includes("./styles.css"));
  assert.ok(!manifest.exports["./nativewind"]);
});
test("Tailwind v4 scans compiled library output", () => {
  const css = text("styles.css");
  assert.match(css, /@source "\.\/lib\/\*\*/);
  assert.match(css, /@source "\.\/src\/\*\*/);
  assert.match(css, /--primary:\s*36 100 154/);
  assert.match(css, /--color-primary:/);
});
test("Unified provider synchronizes colors and feedback", () => {
  const code = text("src/ui-provider.tsx");
  assert.match(code, /vars\(/);
  assert.match(code, /GluestackUIProvider/);
  assert.match(code, /ToastProvider/);
  assert.match(code, /--primary/);
});
test("Foundational composites use source-first primitives", () => {
  for (const [file, expected] of [
    ["src/controls.tsx", "./ui/button"],
    ["src/surface.tsx", "./ui/card"],
    ["src/inputs.tsx", "./ui/input"],
    ["src/data.tsx", "./ui/badge"],
    ["src/polish.tsx", "./ui/avatar"],
  ]) assert.ok(text(file).includes(expected), file + " must import " + expected);
});
test("MIT attribution retained in published package", () => {
  assert.match(text("LICENSE.gluestack"), /MIT License/);
});
