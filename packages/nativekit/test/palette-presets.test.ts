import test from "node:test";
import assert from "node:assert/strict";
import { paletteCatalog,paletteIds,resolvePaletteOverrides,contrastRatio,mixHex,readableTextColor } from "../src/theme/palette-presets";
import { createTheme } from "../src/theme";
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
    assert.equal(colors.danger,undefined);
  }
});
test("mix and readable text choose accessible values",()=>{
 assert.equal(mixHex("#000000","#FFFFFF",0.5),"#808080");
 assert.equal(readableTextColor("#FFFFFF"),"#000000");
 assert.equal(readableTextColor("#000000"),"#FFFFFF");
});
