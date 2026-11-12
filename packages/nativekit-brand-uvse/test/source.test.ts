import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
test("UVSE mark uses a standalone vector with accessible metadata", () => {
  const svg = readFileSync(new URL("../assets/uvse.svg", import.meta.url), "utf8");
  assert.match(svg, /viewBox="0 0 64 64"/);
  assert.equal((svg.match(/<circle /g) ?? []).length, 2);
  assert.match(svg, /aria-label="Undugu Vero mark"/);
});
