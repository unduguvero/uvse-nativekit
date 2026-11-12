import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
test("icon adapter is an optional package with peer dependencies", () => {
  const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.ok(manifest.peerDependencies["lucide-react-native"]);
  assert.equal(manifest.name, "@uvse/nativekit-icons");
});
