import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
const root = resolve(import.meta.dirname, "..");
for (const folder of ["nativekit", "nativekit-workflows", "nativekit-charts", "nativekit-icons", "nativekit-files", "nativekit-tree", "nativekit-motion", "nativekit-a11y", "nativekit-patterns", "nativekit-brand-uvse"]) {
  const rootPath = join(root, "packages", folder);
  const manifest = JSON.parse(readFileSync(join(rootPath, "package.json"), "utf8"));
  for (const entry of ["main", "types"]) {
    if (!existsSync(join(rootPath, manifest[entry]))) throw new Error(folder + ": missing " + entry);
  }
  if (manifest.private === true) throw new Error(folder + ": package must be packable");
  if (manifest.dependencies?.["react"] || manifest.dependencies?.["react-native"]) {
    throw new Error(folder + ": React and RN must be peers");
  }
}
const coreRoot = join(root, "packages", "nativekit");
const core = JSON.parse(readFileSync(join(coreRoot, "package.json"), "utf8"));
const compiled = (path) => existsSync(join(coreRoot, path.replace(/^\.\//, "")));
for (const key of [".", "./theme", "./ui", "./components", "./providers",
  "./utils", "./ui-provider", "./styles.css", "./styles.native.css"]) {
  const entry = core.exports[key];
  if (typeof entry === "string") {
    if (!compiled(entry)) throw new Error("nativekit: missing export target " + key + " -> " + entry);
    continue;
  }
  for (const condition of ["types", "default"]) {
    const target = entry?.[condition];
    if (target && !compiled(target)) {
      throw new Error("nativekit: missing export target " + key + " -> " + target);
    }
  }
}
for (const legacyModule of [
  "advanced-data", "advanced-inputs", "advanced-motion", "advanced-navigation",
  "advanced-overlays", "animated-tabs", "branding", "breakpoints",
  "button-groups", "choices", "consent-model", "consent", "controls", "data",
  "display", "entrances", "error-boundary", "extra-skeletons", "feedback",
  "form-utils", "inputs", "layout", "link-policy", "links", "more-navigation",
  "motion", "navigation", "notifications", "overlays", "palette-presets",
  "palette-selectors", "people-management", "people", "polish", "provider",
  "recovery", "screens", "sections", "states", "surface", "table-model",
  "templates", "toast-utils", "variant-contract", "welcome", "widget-layout",
  "widgets",
]) {
  if (existsSync(join(coreRoot, "lib", legacyModule + ".js"))) {
    throw new Error("nativekit: stale root-level build artifact lib/" + legacyModule + ".js");
  }
}
if (existsSync(join(coreRoot, "lib", "theme", "palette-selectors.js"))) {
  throw new Error("nativekit: stale build artifact lib/theme/palette-selectors.js");
}
for (const [sourceFolder, exportPattern] of [
  ["ui", "./ui/*"],
  ["components", "./components/*"],
]) {
  const dirs = readdirSync(join(coreRoot, "src", sourceFolder), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  for (const name of dirs) {
    const publicExport = core.exports[exportPattern];
    const js = publicExport.default.replace("*", name);
    const types = publicExport.types.replace("*", name);
    if (!compiled(js) || !compiled(types)) {
      throw new Error(`nativekit: missing compiled subpath ${name}: ${js} / ${types}`);
    }
  }
}
console.log("Compiled entrypoints exist and runtime peer contracts passed.");
