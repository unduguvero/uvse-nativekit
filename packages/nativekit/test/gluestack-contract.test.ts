import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { resolvePaletteOverrides } from "../src/theme/palette-presets";
import { createTheme } from "../src/theme/theme";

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
  assert.equal(manifest.version, "0.2.0-alpha.11");
  assert.equal(manifest.peerDependencies["react-native-safe-area-context"], ">=5.4.0");
});
test("NativeWind 5 and React Native CSS are an exact RC pair", () => {
  assert.equal(manifest.peerDependencies.nativewind, "5.0.0-rc.1");
  assert.equal(manifest.peerDependencies["react-native-css"], "3.1.0-rc.1");
  assert.ok(manifest.files.includes("styles.css"));
  assert.ok(manifest.files.includes("styles.native.css"));
  assert.ok(manifest.sideEffects.includes("./styles.css"));
  assert.ok(manifest.sideEffects.includes("./styles.native.css"));
  assert.equal(manifest.exports["./styles.native.css"], "./styles.native.css");
  assert.ok(!manifest.exports["./nativewind"]);
});
test("native stylesheet excludes browser-only CSS candidates", () => {
  const css = text("styles.native.css");
  assert.match(css, /@source not inline\("\{fixed,block,grid,inline,table,/);
  assert.match(css, /@source not inline\("tabular-nums"\)/);
  assert.match(css, /web:cursor-pointer/);
  assert.match(css, /web:outline/);
});
test("Tailwind scans compiled output and matches UVSE Refined light/dark variables", () => {
  const css = text("styles.css");
  assert.match(css, /@source "\.\/lib\/\*\*/);
  assert.match(css, /@source "\.\/src\/\*\*/);
  const lightRule = css.match(/:root\s*\{([^}]+)\}/)?.[1];
  const darkRule = css.match(/@media\s*\(prefers-color-scheme:\s*dark\)[\s\S]*?:root\s*\{([^}]+)\}/)?.[1];
  assert.ok(lightRule && darkRule, "Missing native-safe light/dark CSS fallbacks");
  const rgb = (hex: string) =>
    [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(" ");
  for (const mode of ["light", "dark"] as const) {
    const c = createTheme(mode, resolvePaletteOverrides("uvse", mode, createTheme(mode))).colors;
    const rule = mode === "dark" ? darkRule : lightRule;
    for (const [cssRole, semantic] of [
      ["primary", "primary"], ["primary-foreground", "onPrimary"],
      ["background", "canvas"], ["foreground", "foreground"],
      ["card", "surface"], ["popover", "raised"],
      ["secondary", "secondary"], ["secondary-foreground", "onSecondary"],
      ["muted", "inset"], ["muted-foreground", "muted"],
      ["accent", "accent"], ["accent-foreground", "onAccent"],
      ["border", "border"], ["input", "borderStrong"],
      ["ring", "focus"],
    ] as const) {
      assert.ok(rule.includes(`--${cssRole}: ${rgb(c[semantic])};`),
        `${mode} CSS role ${cssRole} diverged from UVSE Refined`);
    }
  }
  assert.match(css, /--color-primary:/);
});

test("Unified provider synchronizes colors and feedback", () => {
  const code = text("src/providers/ui-provider.tsx");
  assert.match(code, /vars\(/);
  assert.match(code, /GluestackUIProvider/);
  assert.match(code, /ToastProvider/);
  assert.match(code, /--primary/);
  assert.match(code, /<View className="will-change-variable" style=\{\[\{ flex: 1 \}, tokens\]\}>/);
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
test("WelcomeScreen marks its title as the screen heading", () => {
  const welcome = text("src/components/layouts/welcome.tsx");
  assert.match(welcome, /<NKText accessibilityRole="header" variant="display">\{title\}<\/NKText>/);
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
