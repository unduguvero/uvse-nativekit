import test from "node:test";
import assert from "node:assert/strict";
import { lightTheme, darkTheme } from "../../nativekit/src/theme";
import { patternCatalog, patternNames } from "../src/catalog";
import {
  isHexColor, resolvePatternColors, patternOpacity,
  makePatternSvg, resolveGradientColors,
} from "../src/palette";

test("all six original geometries are complete, local and free of executable SVG", () => {
  assert.equal(patternNames.length, 6);
  for (const name of patternNames) {
    const metadata = patternCatalog[name];
    assert.ok(metadata.geometry.length > 1000);
    assert.ok(metadata.slots >= 4);
    const xml = makePatternSvg(name, resolvePatternColors(name, lightTheme, "light"));
    assert.match(xml, /^<svg /);
    assert.ok(xml.includes("viewBox="));
    assert.doesNotMatch(xml, /\{\{c\d+\}\}/);
    assert.doesNotMatch(xml, /<script|<image|<foreignObject|xlink:href|data:|<use|url\(/i);
    assert.match(xml, /<(path|rect)\b/);
  }
});
test("semantic palettes respond to different light and dark tokens", () => {
  const a = resolvePatternColors("topographic", lightTheme, "light");
  const b = resolvePatternColors("topographic", darkTheme, "dark");
  assert.notDeepEqual(a, b);
  assert.ok(a.every(isHexColor));
  assert.deepEqual(resolvePatternColors("geometric-tiles", lightTheme,"light","original"),
    patternCatalog["geometric-tiles"].originalColors);
});
test("custom vivid colors and opacity are clamped and injection-safe", () => {
  const result = resolvePatternColors("rounded-mosaic",lightTheme,"light","auto","neutral",
    ["#ff0000","#00ff00","#0000ff"]);
  assert.equal(result.length,5);
  assert.equal(result[0],"#ff0000");
  assert.equal(patternOpacity(),0.10);
  assert.equal(patternOpacity("vivid"),0.9);
  assert.equal(patternOpacity("ambient",3),1);
  assert.equal(patternOpacity("ambient",-1),0);
  assert.throws(() => resolvePatternColors("rounded-mosaic",lightTheme,"light","auto","neutral",
    ["red\"/><script/>"]));
  assert.throws(() => makePatternSvg("rounded-mosaic",["javascript:alert(1)"]));
});
test("different scaling modes generate supported preserveAspectRatio values", () => {
  const colors = resolvePatternColors("topographic",lightTheme,"light");
  assert.match(makePatternSvg("topographic",colors,"cover"), /xMidYMid slice/);
  assert.match(makePatternSvg("topographic",colors,"contain"), /xMidYMid meet/);
  assert.match(makePatternSvg("topographic",colors,"stretch"), /preserveAspectRatio="none"/);
});
test("gradient styles validate hexadecimal colors", () => {
  assert.deepEqual(resolveGradientColors(lightTheme,"soft"),
    [lightTheme.colors.surface,lightTheme.colors.inset]);
  assert.throws(() => resolveGradientColors(lightTheme,"brand",["url(#bad)","#ffeecc"]));
});
