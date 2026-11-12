import { existsSync, readFileSync } from "node:fs";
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
console.log("Compiled entrypoints exist and runtime peer contracts passed.");
