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
assert.match(libraryCss, /--primary:\s*15 106 79/);
assert.match(libraryCss, /--background:\s*234 243 238/);
assert.match(libraryCss, /--accent:\s*212 167 44/);
assert.match(libraryCss, /--primary:\s*63 163 124/);
assert.match(libraryCss, /--background:\s*15 26 22/);
assert.match(libraryCss, /@source "\.\/lib/);
assert.match(metro, /withNativewind/);
assert.match(file("examples/expo-showcase/App.tsx"), /import "\.\/global.native.css"/);
assert.match(file("examples/expo-showcase/App.web.tsx"), /import "\.\/global.css"/);
const nativeCss = file("examples/expo-showcase/global.native.css");
assert.doesNotMatch(nativeCss, /@import "tailwindcss\/preflight.css"/);
assert.match(css, /@import "tailwindcss\/preflight.css"/);
for (const entry of [nativeCss, css]) {
  assert.match(entry, /@import "tailwindcss\/theme.css" layer\(theme\)/);
  assert.match(entry, /@import "tailwindcss\/utilities.css"/);
  assert.match(entry, /@import "nativewind\/theme"/);
  assert.match(entry, /@uvse\/nativekit\/styles.css/);
}
// The brand-specific default is UVSE, while the old blue palette remains selectable.
assert.match(shell, /useState<PaletteSelection>\("uvse"\)/);
assert.doesNotMatch(shell, /const overrides = palette === "default"/);
const paletteSelector = file("packages/nativekit/src/components/theme/palette-selectors.tsx");
assert.match(paletteSelector, /"uvse","classic-blue",\.\.\.paletteIds/);
assert.match(paletteSelector, /Classic Blue/);
const brandColors = file("packages/nativekit/src/theme/uvse-brand.ts");
assert.match(brandColors, /"emeraldGreen": "#004F2E"/);
assert.match(brandColors, /"sneezeweeds": "#F2B635"/);
assert.match(file("packages/nativekit/src/providers/ui-provider.tsx"), /palette = "uvse"/);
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
assert.match(pieces, /heroStart/);
assert.match(pieces, /mixHex/);
assert.doesNotMatch(pieces, /offset="\.54"/);
assert.match(pieces, /offset="54%"/);
assert.match(shell, /<NavigationBar variant="dock"/);
assert.doesNotMatch(shell, /prominentKey=|prominentColor=/);
assert.match(shell, /active=\{active\} size=\{21\}/);
const dockSource = file("packages/nativekit/src/components/navigation/navigation.tsx");
assert.match(dockSource, /backgroundColor: selected \? t\.colors\.secondary : "transparent"/);
assert.match(dockSource, /borderRadius: dock \? t\.radius\.lg : t\.radius\.md/);
assert.match(file("packages/nativekit/src/theme/palette-presets.ts"), /canvas, surface, raised, inset, foreground, muted/);
assert.match(file("examples/expo-showcase/AnalyticsDesignCard.tsx"), /t\.colors\.inset/);
assert.match(file("examples/expo-showcase/GroupComposerPreview.tsx"), /backgroundColor: c\.surface/);
assert.match(file("examples/expo-showcase/OnboardingDesignGallery.tsx"), /slideColors/);
assert.match(shell, /IBMPlexSans_700Bold/);
assert.match(shell, /Inter_400Regular/);
assert.match(shell, /FiraCode_400Regular/);
assert.ok(existsSync(resolve(root,"packages/nativekit/LICENSE.gluestack")));
console.log("Static source design and dependency contracts passed. Runtime/device validation still required.");
