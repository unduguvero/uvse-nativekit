import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const base = join(root, "packages", "nativekit", "src", "ui");
const rejected = [
  "h-fit", "w-fit", "h-min", "h-max", "w-min", "w-max",
  "overflow-y-auto", "overflow-x-auto", "overflow-scroll", "overflow-clip",
  "basis-auto", "border-none", "order-first", "order-last", "order-none",
];
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = join(dir, entry.name);
    return entry.isDirectory() ? walk(file)
      : entry.name.endsWith(".tsx") ? [file] : [];
  });
}
const findings = [];
for (const path of walk(base)) {
  const source = readFileSync(path, "utf8");
  for (const utility of rejected) {
    const regex = new RegExp("(^|[\\s'\"=:])" + utility + "(?=[\\s'\"]|$)", "gm");
    if (regex.test(source)) findings.push(path.replace(root + "/", "") + ": " + utility);
  }
}
assert.deepEqual(findings, [], "Unsupported native RC utilities detected: " + findings.join(", "));
console.log("NativeWind v5 RC utility audit passed for core Gluestack TSX files.");
