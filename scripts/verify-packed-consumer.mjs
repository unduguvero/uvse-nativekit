/**
 * Builds from .tgz artifacts in a temporary independent Expo app.
 * Deliberately keeps the temp project outside the NativeKit checkout.
 * This catches missing exports and registry fallback dependencies.
 */
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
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
  pkg.packageManager = "pnpm@12.21.0";
  for (const component of requiredVersions) {
    const sourceManifest = JSON.parse(readFileSync(join(root, "packages", component, "package.json"), "utf8"));
    const name = "uvse-" + component + "-" + sourceManifest.version + ".tgz";
    const source = join(artifacts, name);
    if (!existsSync(source)) throw new Error("Missing archive: " + name);
    pkg.dependencies["@uvse/" + component] = "file:" + source;
  }
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
  writeFileSync(join(scratch, "pnpm-workspace.yaml"), [
    "packages:",
    "  - .",
    "allowBuilds:",
    "  esbuild: true",
    "  '@tailwindcss/oxide@4.1.12': true",
    "minimumReleaseAgeExclude:",
    "  - expo@58.0.25",
    "",
  ].join("\n"));
  const env = { ...process.env, CI: "1", EXPO_NO_TELEMETRY: "1" };
  function run(cmd, args) {
    execFileSync(cmd, args, { cwd: scratch, env, stdio: "inherit", timeout: 600000 });
  }
  run("corepack", ["pnpm", "install", "--no-frozen-lockfile"]);
  // NativeWind 5 uses react-native-css, not the v4 css-interop JSX runtime.
  // Direct dependencies must be installed by the consuming Expo application.
  for (const name of ["nativewind", "react-native-css", "@gluestack-ui/core"]) {
    const manifest = join(scratch, "node_modules", ...name.split("/"));
    if (!existsSync(manifest)) {
      throw new Error("Missing runtime Gluestack/NativeWind dependency " + name);
    }
  }
  const cssFile = join(scratch, "node_modules", "@uvse", "nativekit", "styles.css");
  if (!existsSync(cssFile)) throw new Error("Packed NativeKit is missing its Tailwind v4 stylesheet");
  const css = readFileSync(cssFile, "utf8");
  if (!css.includes("@source") || !css.includes("--primary")) {
    throw new Error("Packed NativeKit stylesheet is missing explicit class sources or tokens");
  }
  for (const component of requiredVersions) {
    const name = "@uvse/" + component;
    const manifest = join(scratch, "node_modules", ...name.split("/"), "package.json");
    if (!existsSync(manifest)) throw new Error("Tarball not installed: " + name);
    const installed = JSON.parse(readFileSync(manifest, "utf8"));
    const sourceManifest = JSON.parse(readFileSync(join(root, "packages", component, "package.json"), "utf8"));
    if (installed.name !== name || installed.version !== sourceManifest.version) {
      throw new Error("Unexpected package resolved for " + name);
    }
  }
  const exportResult = spawnSync("corepack", ["pnpm", "exec", "expo", "export",
    "--platform", platform, "--output-dir", join(scratch, "export-" + platform)], {
    cwd: scratch, env, encoding: "utf8", timeout: 600000, maxBuffer: 64 * 1024 * 1024,
  });
  const exportLog = `${exportResult.stdout ?? ""}\n${exportResult.stderr ?? ""}`;
  if (exportResult.error || exportResult.status !== 0) {
    throw new Error(`Packed ${platform} consumer export failed:\n${exportLog}`);
  }
  const cssDrops = exportLog.match(/react-native-css: .* - \d+ declarations? dropped, no React Native equivalent/g);
  if (cssDrops) {
    throw new Error(`Packed ${platform} consumer has unsupported native CSS:\n${[...new Set(cssDrops)].join("\n")}`);
  }
  process.stdout.write(exportResult.stdout ?? "");
  process.stderr.write(exportResult.stderr ?? "");
  console.log("Packed " + platform + " consumer export passed:", basename(scratch));
} finally {
  if (!process.env.NATIVEKIT_KEEP_SMOKE_DIR) rmSync(scratch, { recursive: true, force: true });
}
