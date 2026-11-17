import assert from "node:assert/strict";
import test from "node:test";
import { createTheme } from "../src/theme";
import { fontWeightForVariant } from "../src/theme/typography";
import { sizeFromWidth } from "../src/theme/breakpoints";
import { defaultStateCopy } from "../src/utils/states";

test("theme overrides preserve other semantic values", () => {
  const theme = createTheme("dark", { colors: { primary: "#123456" } });
  assert.equal(theme.colors.primary, "#123456");
  assert.equal(theme.colors.canvas, "#0B1728");
  assert.equal(theme.spacing.md, 16);
});
test("default theme exposes the approved UVSE type families", () => {
  const theme = createTheme();
  assert.deepEqual(theme.typography, {
    heading: "IBM Plex Sans",
    body: "Inter",
    label: "Inter",
    mono: "Fira Code",
    display: "IBM Plex Sans",
    numeric: "Fira Code",
  });
});
test("semantic text variants select a bundled family weight", () => {
  assert.equal(fontWeightForVariant("body"), "400");
  assert.equal(fontWeightForVariant("caption"), "400");
  assert.equal(fontWeightForVariant("mono"), "400");
  assert.equal(fontWeightForVariant("numeric"), "500");
  assert.equal(fontWeightForVariant("label"), "600");
  assert.equal(fontWeightForVariant("button"), "600");
  assert.equal(fontWeightForVariant("subtitle"), "600");
  assert.equal(fontWeightForVariant("heading"), "700");
  assert.equal(fontWeightForVariant("title"), "700");
  assert.equal(fontWeightForVariant("display"), "700");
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
