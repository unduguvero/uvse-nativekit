import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
test("modern font icon family is an optional peer and public subpath", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.peerDependenciesMeta["@react-native-vector-icons/ionicons"].optional, true);
  assert.ok(pkg.exports["./ionicons"]);
  assert.equal(pkg.peerDependencies["react-native"]?.startsWith(">="), true);
});
