/**
 * Builds from .tgz artifacts in a temporary independent Expo app.
 * Deliberately keeps the temp project outside the NativeKit checkout.
 * This catches missing exports and registry fallback dependencies.
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { createRequire } from "node:module";
const root = resolve(import.meta.dirname, "..");
const useNativeExample = process.argv.includes("--native");
const samples = join(root, "examples", useNativeExample ? "native-integrations" : "expo-showcase");
const artifacts = join(root, "artifacts");
const scratch = mkdtempSync(join(tmpdir(), "nativekit-packed-consumer-"));
const platform = process.argv.includes("--ios") ? "ios" : "android";
const baseVersions = ["nativekit", "nativekit-workflows", "nativekit-charts", "nativekit-icons", "nativekit-files", "nativekit-tree", "nativekit-patterns", "nativekit-brand-uvse"];
const nativeVersions = ["nativekit-motion", "nativekit-a11y"];
const requiredVersions = useNativeExample ? [...baseVersions, ...nativeVersions] : baseVersions;
try {
  if (!existsSync(join(artifacts, "SHA256SUMS"))) {
    throw new Error("Run pnpm pack:local before smoke-testing a packed consumer.");
  }
  cpSync(samples, scratch, {
    recursive: true,
    filter: (source) => !source.includes("/node_modules") && !source.includes("/.expo"),
  });
  const pkgPath = join(scratch, "package.json");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  pkg.name = "nativekit-isolated-consumer";
  pkg.packageManager = "pnpm@12.9.1";
  for (const component of requiredVersions) {
    const name = "uvse-" + component + "-0.1.0.tgz";
    const source = join(artifacts, name);
    if (!existsSync(source)) throw new Error("Missing archive: " + name);
    pkg.dependencies["@uvse/" + component] = "file:" + source;
  }
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
  const tailwindFile = join(scratch, "tailwind.config.js");
  if (existsSync(tailwindFile)) {
    const tailwind = readFileSync(tailwindFile, "utf8")
    .replace(/,\s*"\.\.\/\.\.\/packages\/nativekit\/lib\/\*\*\/\*\.\{js,jsx\}"/, "")
    .replace(/,\s*"\.\.\/\.\.\/packages\/nativekit-workflows\/lib\/\*\*\/\*\.\{js,jsx\}"/, "");
    writeFileSync(tailwindFile, tailwind);
  }
  const env = { ...process.env, CI: "1", EXPO_NO_TELEMETRY: "1" };
  function run(cmd, args) {
    execFileSync(cmd, args, { cwd: scratch, env, stdio: "inherit", timeout: 600000 });
  }
  run("corepack", ["pnpm", "install", "--no-frozen-lockfile"]);
  // NativeWind 4 Babel output imports this JSX runtime from the consumer root.
  // pnpm isolates transitive dependencies, so the Expo app must depend on the
  // v4 CSS engine directly rather than relying on NativeWind's internal copy.
  if (pkg.dependencies.nativewind) {
    const requireFromConsumer = createRequire(pkgPath);
    try {
      requireFromConsumer.resolve("react-native-css-interop/jsx-runtime");
    } catch (error) {
      throw new Error(
        "Isolated Expo consumer cannot resolve react-native-css-interop/jsx-runtime. " +
        "Declare react-native-css-interop in the showcase dependencies and pin a NativeWind 4-compatible version.",
        { cause: error },
      );
    }
  }
  for (const component of requiredVersions) {
    const name = "@uvse/" + component;
    const manifest = join(scratch, "node_modules", ...name.split("/"), "package.json");
    if (!existsSync(manifest)) throw new Error("Tarball not installed: " + name);
    const installed = JSON.parse(readFileSync(manifest, "utf8"));
    if (installed.name !== name || installed.version !== "0.1.0") {
      throw new Error("Unexpected package resolved for " + name);
    }
  }
  run("corepack", ["pnpm", "exec", "expo", "export",
    "--platform", platform, "--output-dir", join(scratch, "export-" + platform)]);
  console.log("Packed " + platform + " consumer export passed:", basename(scratch));
} finally {
  if (!process.env.NATIVEKIT_KEEP_SMOKE_DIR) rmSync(scratch, { recursive: true, force: true });
}
