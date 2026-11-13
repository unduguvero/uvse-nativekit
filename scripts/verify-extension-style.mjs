import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const core = join(root, "packages", "nativekit");
const css = readFileSync(join(core, "styles.css"), "utf8");
const folders = [
  "nativekit-workflows", "nativekit-files", "nativekit-tree",
  "nativekit-patterns", "nativekit-brand-mianni", "nativekit-charts",
  "nativekit-icons", "nativekit-motion", "nativekit-a11y",
];
function filesUnder(folder) {
  if (!existsSync(folder)) return [];
  return readdirSync(folder, { withFileTypes: true }).flatMap(item => {
    const target = join(folder, item.name);
    return item.isDirectory() ? filesUnder(target)
      : /\.(tsx|ts)$/.test(item.name) && !target.includes("/generated/")
        ? [target] : [];
  });
}
const declared = new Set([...css.matchAll(/@source inline\("([^"]+)"\);/g)].map(m => m[1]));
const missing = new Map();
let scanned = 0, styledFiles = 0;
for (const folder of folders) {
  const packageRoot = join(root, "packages", folder);
  const p = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));
  assert.equal(p.peerDependencies["@uvse/nativekit"], ">=0.2.0-alpha.1 <1.0.0",
    folder + " must use new Gluestack-backed core peer API");
  for (const path of filesUnder(join(packageRoot, "src"))) {
    const source = readFileSync(path, "utf8");
    if (!path.endsWith(".tsx")) continue;
    scanned++;
    const classes = [...source.matchAll(/className\s*=\s*["']([^"']+)["']/g)]
      .flatMap(match => match[1].split(/\s+/).filter(Boolean));
    if (classes.length) {
      styledFiles++;
      assert.ok(source.includes("@uvse/nativekit/ui/"),
        path + " uses NativeWind classes but not shared Gluestack primitives");
    }
    for (const token of classes) {
      if (!declared.has(token)) {
        const found = missing.get(token) ?? [];
        found.push(path.replace(root + "/", ""));
        missing.set(token, found);
      }
    }
  }
}
assert.deepEqual([...missing.keys()], [],
  "Extension styles missing in @uvse/nativekit/styles.css safelist: " +
  JSON.stringify(Object.fromEntries(missing)));
assert.ok(!css.includes(":root.dark") && !css.includes(":root.light"),
  "NativeWind v5 rejects class-based root theme selectors on native");
for (const app of ["expo-showcase", "native-integrations"]) {
  const dir = join(root, "examples", app);
  const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  assert.equal(pkg.dependencies.nativewind, "5.0.0-rc.1");
  assert.equal(pkg.dependencies["react-native-css"], "3.1.0-rc.1");
  const webCss = readFileSync(join(dir, "global.css"), "utf8");
  const nativeCss = readFileSync(join(dir, "global.native.css"), "utf8");
  for (const content of [webCss, nativeCss]) {
    assert.match(content, /@uvse\/nativekit\/styles.css/);
    assert.match(content, /@import "nativewind\/theme"/);
    assert.match(content, /@import "tailwindcss\/utilities.css"/);
  }
  assert.match(webCss, /@import "tailwindcss\/preflight.css"/);
  assert.doesNotMatch(nativeCss, /@import "tailwindcss\/preflight.css"/);
  assert.match(readFileSync(join(dir, "metro.config.js"), "utf8"), /withNativewind/);
  assert.match(readFileSync(join(dir, "App.tsx"), "utf8"), /global\.native\.css/);
  assert.match(readFileSync(join(dir, "App.web.tsx"), "utf8"), /global\.css/);
}
console.log("Extension styling: " + folders.length + " packages, " + scanned +
  " TSX files, " + styledFiles + " styled files, " + declared.size +
  " safelisted utility tokens; host app contracts checked.");
