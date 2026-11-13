import test from "node:test";
import assert from "node:assert/strict";
import { paletteCatalog,paletteIds,resolvePaletteOverrides,contrastRatio,mixHex,readableTextColor } from "../src/theme/palette-presets";
import { createTheme } from "../src/theme";
import { uvseBrandColors } from "../src/theme/uvse-brand";
test("all eight uploaded palettes and every original shade stop survive",()=>{
  assert.equal(paletteIds.length,8);
  for(const id of paletteIds){const p=paletteCatalog[id];assert.equal(p.swatches.length,5);
    for(const s of p.swatches){assert.equal(Object.keys(s.shades).length,11);assert.match(s.hex,/^#[0-9A-F]{6}$/);}}
  assert.equal(paletteCatalog["palette-4"].swatches[0].name,"Celadon");
  assert.equal(paletteCatalog["palette-4"].swatches[1].name,"Celadon 2");
});
test("primary/onPrimary pair meets normal text contrast in both modes",()=>{
  for(const id of paletteIds)for(const mode of ["light","dark"] as const){
    const t=createTheme(mode);const colors=resolvePaletteOverrides(id,mode,t).colors!;
    assert.ok(contrastRatio(colors.primary!,colors.onPrimary!)>=4.5,id+" "+mode);
    assert.ok(contrastRatio(colors.accent!,colors.onAccent!)>=4.5,id+" accent "+mode);
    assert.equal(colors.danger,undefined);
  }
});
test("mix and readable text choose accessible values",()=>{
 assert.equal(mixHex("#000000","#FFFFFF",0.5),"#808080");
 assert.equal(readableTextColor("#FFFFFF"),"#000000");
 assert.equal(readableTextColor("#000000"),"#FFFFFF");
});

test("palette selection themes every major semantic surface in light and dark", () => {
  const roles = [
    "canvas", "surface", "raised", "inset", "foreground", "muted",
    "primary", "secondary", "border", "borderStrong", "focus",
    "skeleton", "overlay",
  ] as const;
  for (const mode of ["light", "dark"] as const) {
    const base = createTheme(mode);
    const seenCanvas = new Set<string>();
    const seenSurfaces = new Set<string>();
    for (const id of paletteIds) {
      const overrides = resolvePaletteOverrides(id, mode, base);
      const themed = createTheme(mode, overrides);
      const { colors: c } = themed;
      for (const key of roles) {
        assert.notEqual(c[key], base.colors[key], `${id} ${mode} did not theme ${key}`);
      }
      assert.match(c.canvas, /^#[0-9A-F]{6}$/i);
      assert.match(c.surface, /^#[0-9A-F]{6}$/i);
      assert.ok(contrastRatio(c.foreground, c.canvas) >= 4.5,
        `${id} ${mode}: unreadable text on canvas`);
      assert.ok(contrastRatio(c.foreground, c.surface) >= 4.5,
        `${id} ${mode}: unreadable text on surface`);
      assert.ok(contrastRatio(c.muted, c.canvas) >= 4.5,
        `${id} ${mode}: unreadable muted text on canvas`);
      assert.ok(contrastRatio(c.muted, c.surface) >= 4.5,
        `${id} ${mode}: unreadable muted text on surface`);
      assert.ok(contrastRatio(c.muted, c.raised) >= 4.5,
        `${id} ${mode}: unreadable muted text on raised card`);
      assert.ok(contrastRatio(c.primary, c.onPrimary) >= 4.5,
        `${id} ${mode}: unreadable primary action label`);
      assert.ok(contrastRatio(c.secondary, c.onSecondary) >= 4.5,
        `${id} ${mode}: unreadable secondary action label`);
      for (const status of ["success", "warning", "danger", "info"] as const) {
        assert.equal(c[status], base.colors[status],
          `${id} ${mode}: semantic ${status} cannot depend on branding`);
      }
      seenCanvas.add(c.canvas);
      seenSurfaces.add(c.surface);
    }
    assert.equal(seenCanvas.size, paletteIds.length, mode + " canvases should differ");
    assert.equal(seenSurfaces.size, paletteIds.length, mode + " card surfaces should differ");
  }
});

test("UVSE palette copies all 24 design-token swatches with the expected brand anchors", () => {
  assert.equal(Object.keys(uvseBrandColors).length, 24);
  assert.equal(uvseBrandColors.emeraldGreen, "#004F2E");
  assert.equal(uvseBrandColors.sneezeweeds, "#F2B635");
  assert.equal(uvseBrandColors.blindForest, "#12221A");
  assert.equal(uvseBrandColors.whiteChalk, "#F6F4F1");
  assert.equal(uvseBrandColors.basaltBlack, "#1C1F1D");
  assert.equal(uvseBrandColors.ivory, "#FDFDD0");
});

test("UVSE Refined maps soft mint/white and deep forest surfaces in light/dark", () => {
  const expected = {
    light: {
      canvas: "#EAF3EE", surface: "#FFFFFF", raised: "#F7FAF8",
      inset: "#EDF2EF", foreground: "#1C1F1D", muted: "#55635C",
      primary: "#0F6A4F", onPrimary: "#FFFFFF",
      secondary: "#DDEAE3", onSecondary: "#184536",
      accent: "#D4A72C", onAccent: "#1C1F1D",
      border: "#D4E0D8", borderStrong: "#758F80", focus: "#0F6A4F",
      skeleton: "#DDE8E1",
    },
    dark: {
      canvas: "#0F1A16", surface: "#152722", raised: "#1D332C",
      inset: "#12211D", foreground: "#F4F7F4", muted: "#C7D4CC",
      primary: "#3FA37C", onPrimary: "#08110E",
      secondary: "#234238", onSecondary: "#F4F7F4",
      accent: "#E1B63A", onAccent: "#1C1F1D",
      border: "#274238", borderStrong: "#749582", focus: "#5AC497",
      skeleton: "#2B453A",
    },
  } as const;

  for (const mode of ["light", "dark"] as const) {
    const base = createTheme(mode);
    const overrides = resolvePaletteOverrides("uvse", mode, base);
    const c = createTheme(mode, overrides).colors;

    for (const [role, color] of Object.entries(expected[mode])) {
      assert.equal(c[role as keyof typeof c], color, mode + ": " + role);
    }

    // WCAG AA text contrast across every major surface, including inputs.
    for (const surface of ["canvas", "surface", "raised", "inset"] as const) {
      assert.ok(contrastRatio(c.foreground, c[surface]) >= 4.5,
        mode + ": foreground on " + surface);
      assert.ok(contrastRatio(c.muted, c[surface]) >= 4.5,
        mode + ": muted on " + surface);
    }
    for (const [ink, bg] of [
      [c.onPrimary, c.primary],
      [c.onSecondary, c.secondary],
      [c.onAccent, c.accent],
    ] as const) {
      assert.ok(contrastRatio(ink, bg) >= 4.5,
        mode + ": unreadable action or selected-state text");
    }
    // An essential input boundary must be perceptible on white and inset cards.
    for (const bg of [c.surface, c.inset]) {
      assert.ok(contrastRatio(c.borderStrong, bg) >= 3,
        mode + ": insufficient input boundary contrast");
    }
    assert.notEqual(c.canvas, c.surface, mode + ": canvas and cards must differ");
    assert.notEqual(c.surface, c.raised, mode + ": cards and elevated panels must differ");
    assert.notEqual(c.secondary, c.inset, mode + ": selection must differ from input");
    assert.deepEqual(resolvePaletteOverrides("default", mode, base), overrides,
      "Legacy default selection should alias UVSE Refined");

    for (const status of ["success", "warning", "danger", "info"] as const) {
      assert.equal(c[status], base.colors[status],
        mode + ": safety status colors must stay semantic");
    }
  }
});

test("Classic Blue retains the exact previously selected blue theme", () => {
  for (const mode of ["light", "dark"] as const) {
    const c = createTheme(mode, resolvePaletteOverrides("classic-blue", mode, createTheme(mode))).colors;
    assert.equal(c.canvas, mode === "dark" ? "#0D1B2A" : "#F6F8FC");
    assert.equal(c.primary, mode === "dark" ? "#8FC5F2" : "#24649A");
    assert.equal(c.surface, mode === "dark" ? "#14263A" : "#FFFFFF");
    assert.equal(c.focus, mode === "dark" ? "#8FC5F2" : "#64B9F7");
  }
});

test("host overrides take precedence over any selected palette", () => {
  for (const mode of ["light", "dark"] as const) {
    const base = createTheme(mode);
    for (const selection of ["uvse", "classic-blue", "palette-1"] as const) {
      const resolved = resolvePaletteOverrides(selection, mode, base);
      const scoped = createTheme(mode, {
        ...resolved,
        colors: { ...resolved.colors, surface: "#123456" },
      });
      assert.equal(scoped.colors.surface, "#123456");
    }
  }
});
