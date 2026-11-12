// Prevent deprecated React ref aliases and related removed component types from
// re-entering UVSE NativeKit. This runs before TypeScript build in pnpm verify.
// This is a curated denylist; review upstream @deprecated API notices too.
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const extensions = /\.(?:[cm]?[jt]sx?)$/;
const excludedDirs = new Set(["node_modules", "lib", "dist", "build", ".expo", ".git"]);
export const forbidden = [
  {
    label: "React.ElementRef / ElementRef",
    regex: /\b(?:React\s*\.\s*)?ElementRef\s*</g,
    replacement: "React.ComponentRef or ComponentRef",
  },
  {
    label: "React.VFC / VoidFunctionComponent",
    regex: /\b(?:React\s*\.\s*)?(?:VFC|VoidFunctionComponent)\s*</g,
    replacement: "React.FC or an explicitly typed function",
  },
  {
    label: "React.SFC / StatelessComponent",
    regex: /\b(?:React\s*\.\s*)?(?:SFC|StatelessComponent)\s*</g,
    replacement: "React.FC or an explicitly typed function",
  },
];

export function scanDeprecatedUsage(source, path = "(input)") {
  const results = [];
  for (const entry of forbidden) {
    entry.regex.lastIndex = 0;
    for (const match of source.matchAll(entry.regex)) {
      const line = 1 + (source.slice(0, match.index).match(/\n/g)?.length ?? 0);
      results.push({ path, line, label: entry.label, replacement: entry.replacement });
    }
  }
  return results;
}
function filesUnder(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((ent) => {
    if (ent.isDirectory() && excludedDirs.has(ent.name)) return [];
    const path = join(directory, ent.name);
    if (ent.isDirectory()) return filesUnder(path);
    return ent.isFile() && extensions.test(ent.name) ? [path] : [];
  });
}
export function verifySource(rootDir = root) {
  const findings = [];
  for (const dir of ["packages", "examples"]) {
    for (const path of filesUnder(join(rootDir, dir))) {
      const source = readFileSync(path, "utf8");
      findings.push(...scanDeprecatedUsage(source, relative(rootDir, path)));
    }
  }
  return findings;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const findings = verifySource();
  for (const finding of findings) {
    console.error(`${finding.path}:${finding.line}: Deprecated ${finding.label}. Use ${finding.replacement}.`);
  }
  if (findings.length > 0) process.exitCode = 1;
  else console.log("Deprecated React API guard passed for all NativeKit source and example files.");
}
