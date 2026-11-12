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
assert.equal(pkg.dependencies.nativewind, "5.0.0-rc.1");
assert.equal(pkg.dependencies["react-native-css"], "3.1.0-rc.1");
assert.match(pkg.devDependencies.tailwindcss, /^\^?4\./);
assert.match(css, /@import "nativewind\/theme"/);
assert.match(css, /@uvse\/nativekit\/styles.css/);
const libraryCss = file("packages/nativekit/styles.css");
assert.match(libraryCss, /--primary:\s*36 100 154/);
assert.match(libraryCss, /--background:\s*246 248 252/);
assert.match(libraryCss, /@source "\.\/lib/);
assert.match(metro, /withNativewind/);
assert.match(file("examples/expo-showcase/App.tsx"), /import "\.\/global.css"/);
assert.match(shell, /const tablet = width >= 820/);
assert.match(shell, /NativeKitUIProvider/);
assert.match(file("packages/nativekit/src/providers/ui-provider.tsx"), /vars\(/);
assert.match(shell, /ReferencePageIntro/);
assert.match(shell, /COMMUNITY OPERATIONS|COMMUNITY/);
for (const name of ["overview", "communities", "people", "wallets", "inbox", "showcase", "settings"]) {
  assert.ok(shell.includes(`id: "${name}"`), "Missing screen " + name);
}
assert.match(pieces, /GluestackButton/);
assert.match(pieces, /@uvse\/nativekit\/ui\/button/);
assert.match(file("packages/nativekit/src/components/buttons/button.tsx"), /from ["']\.\.\/\.\.\/ui\/button["']/);
assert.match(file("packages/nativekit/src/components/layouts/surface.tsx"), /from ["']\.\.\/\.\.\/ui\/card["']/);
assert.match(file("packages/nativekit/src/components/inputs/inputs.tsx"), /from ["']\.\.\/\.\.\/ui\/input["']/);
assert.match(file("packages/nativekit/src/components/data-display/data.tsx"), /from ["']\.\.\/\.\.\/ui\/badge["']/);
assert.match(file("packages/nativekit/src/components/people/polish.tsx"), /from ["']\.\.\/\.\.\/ui\/avatar["']/);
assert.match(file("examples/expo-showcase/GluestackGallery.tsx"), /@uvse\/nativekit\/ui\/checkbox/);
assert.match(file("packages/nativekit/src/providers/ui-provider.tsx"), /ToastProvider/);
const corePkg = JSON.parse(file("packages/nativekit/package.json"));
assert.ok(corePkg.exports["./ui/*"]);
assert.ok(corePkg.exports["./components/*"]);
assert.ok(corePkg.exports["./providers"]);
assert.ok(corePkg.exports["./utils"]);
assert.ok(corePkg.exports["./styles.css"]);
assert.ok(corePkg.sideEffects.includes("./styles.css"));
assert.equal(corePkg.version, "0.2.0-alpha.1");
assert.equal(corePkg.peerDependencies.nativewind, "5.0.0-rc.1");
assert.equal(corePkg.peerDependencies["react-native-css"], "3.1.0-rc.1");
assert.ok(file("packages/nativekit/src/ui/index.ts").includes("export * from"));
assert.ok(!existsSync(resolve(root,"packages/nativekit/nativewind.cjs")));
assert.match(pieces, /GluestackCard/);
assert.match(pieces, /contourPaths|const contours/);
assert.match(pieces, /#17416A/);
assert.match(shell, /IBMPlexSans_700Bold/);
assert.match(shell, /Inter_400Regular/);
assert.match(shell, /FiraCode_400Regular/);
assert.ok(existsSync(resolve(root,"packages/nativekit/LICENSE.gluestack")));
console.log("Static source design and dependency contracts passed. Runtime/device validation still required.");
