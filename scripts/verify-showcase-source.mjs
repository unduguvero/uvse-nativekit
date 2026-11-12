import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const file = (path) => readFileSync(resolve(root, path), "utf8");
const pkg = JSON.parse(file("examples/expo-showcase/package.json"));
const shell = file("examples/expo-showcase/UVSEWorkspace.tsx");
const pieces = file("examples/expo-showcase/ReferencePieces.tsx");
const css = file("examples/expo-showcase/global.css");
const metro = file("examples/expo-showcase/metro.config.js");

for (const dependency of ["nativewind", "react-native-css", "@gluestack-ui/core", "@gluestack-ui/utils"]) {
  assert.ok(pkg.dependencies[dependency], "Missing Gluestack/NativeWind dependency " + dependency);
}
assert.match(pkg.dependencies.nativewind, /^\^5\./);
assert.match(pkg.devDependencies.tailwindcss, /^\^4\./);
assert.match(css, /@import "nativewind\/theme"/);
assert.match(css, /--primary:\s*36 100 154/);
assert.match(css, /--background:\s*246 248 252/);
assert.match(metro, /withNativewind/);
assert.match(file("examples/expo-showcase/App.tsx"), /import "\.\/global.css"/);
assert.match(shell, /const tablet = width >= 820/);
assert.match(shell, /GluestackUIProvider/);
assert.match(shell, /ReferencePageIntro/);
assert.match(shell, /COMMUNITY OPERATIONS|COMMUNITY/);
for (const name of ["overview", "communities", "people", "wallets", "inbox", "showcase", "settings"]) {
  assert.ok(shell.includes(`id: "${name}"`), "Missing screen " + name);
}
assert.match(pieces, /GluestackButton/);
assert.match(pieces, /GluestackCard/);
assert.match(pieces, /contourPaths|const contours/);
assert.match(pieces, /#17416A/);
assert.match(shell, /IBMPlexSans_700Bold/);
assert.match(shell, /Inter_400Regular/);
assert.match(shell, /FiraCode_400Regular/);
assert.ok(existsSync(resolve(root,"third_party/gluestack-ui.LICENSE")));
console.log("Static source design and dependency contracts passed. Runtime/device validation still required.");
