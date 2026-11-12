import assert from "node:assert/strict";
import test from "node:test";
import { lightTheme, darkTheme } from "../src/theme";
import { componentSizes, resolveFieldAppearance, resolveVariantAppearance } from "../src/theme/variant-contract";

test("all five button sizes follow accessible increasing visual hierarchy", () => {
  assert.ok(componentSizes.xs < componentSizes.sm);
  assert.ok(componentSizes.sm < componentSizes.md);
  assert.ok(componentSizes.md < componentSizes.lg);
  assert.ok(componentSizes.lg < componentSizes.xl);
});
test("variants resolve correct tone, background and border", () => {
  const solid=resolveVariantAppearance(lightTheme,{tone:"danger",variant:"solid"});
  assert.equal(solid.backgroundColor,lightTheme.colors.danger);
  assert.equal(solid.color,lightTheme.colors.onPrimary);
  const outlined=resolveVariantAppearance(darkTheme,{tone:"success",variant:"outline"});
  assert.equal(outlined.borderColor,darkTheme.colors.success);
  assert.equal(outlined.borderWidth,1);
  const pill=resolveVariantAppearance(lightTheme,{shape:"pill",variant:"soft"});
  assert.equal(pill.radius,lightTheme.radius.full);
});
test("density and validation states derive from semantic tokens", () => {
  const compact=resolveVariantAppearance(lightTheme,{density:"compact"});
  const spacious=resolveVariantAppearance(lightTheme,{density:"spacious"});
  assert.ok(compact.paddingHorizontal < spacious.paddingHorizontal);
  const error=resolveFieldAppearance(lightTheme,{state:"error",variant:"filled"});
  assert.equal(error.borderColor,lightTheme.colors.danger);
  assert.equal(error.backgroundColor,lightTheme.colors.inset);
  const underline=resolveFieldAppearance(lightTheme,{variant:"underline"});
  assert.equal(underline.borderRadius,0);
});
