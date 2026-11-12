import assert from "node:assert/strict";
import test from "node:test";
import { createTheme } from "../src/theme";
import { sizeFromWidth } from "../src/theme/breakpoints";
import { defaultStateCopy } from "../src/utils/states";

test("theme overrides preserve other semantic values", () => {
  const theme = createTheme("dark", { colors: { primary: "#123456" } });
  assert.equal(theme.colors.primary, "#123456");
  assert.equal(theme.colors.canvas, "#0B1728");
  assert.equal(theme.spacing.md, 16);
});
test("layout breakpoints are deterministic", () => {
  assert.equal(sizeFromWidth(599), "compact");
  assert.equal(sizeFromWidth(600), "medium");
  assert.equal(sizeFromWidth(840), "expanded");
});
test("every screen state has user-facing fallback copy", () => {
  for (const copy of Object.values(defaultStateCopy)) {
    assert.ok(copy.title.length > 0);
    assert.ok(copy.message.length > 0);
  }
});
