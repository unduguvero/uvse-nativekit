import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
const root = resolve(import.meta.dirname, "..");
const artifacts = join(root, "artifacts");
mkdirSync(artifacts, { recursive: true });
const packages = ["nativekit", "nativekit-workflows", "nativekit-charts", "nativekit-icons", "nativekit-files", "nativekit-tree", "nativekit-motion", "nativekit-a11y", "nativekit-patterns", "nativekit-brand-uvse"];
const lines = [];
for (const pkg of packages) {
  const path = join(root, "packages", pkg);
  const result = execFileSync("npm", ["pack", "--ignore-scripts", "--pack-destination", artifacts], {
    cwd: path, encoding: "utf8",
  }).trim();
  const filename = result.split("\n").at(-1);
  if (!filename || !filename.endsWith(".tgz")) throw new Error("Unable to pack " + pkg);
  const bytes = readFileSync(join(artifacts, filename));
  lines.push(createHash("sha256").update(bytes).digest("hex") + "  " + filename);
  process.stdout.write(filename + "\n");
}
writeFileSync(join(artifacts, "SHA256SUMS"), lines.join("\n") + "\n");
const published = readdirSync(artifacts).filter((x) => x.endsWith(".tgz"));
if (published.length < packages.length) throw new Error("Missing pack artifacts");
console.log("Local archives and checksums prepared in artifacts/. Nothing was published.");
