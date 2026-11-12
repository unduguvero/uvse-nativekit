# @uvse/nativekit-patterns

A reusable React Native/Expo component package for **six token-driven vector decorations** from the uploaded SVG archive.

Patterns: `geometric-tiles`, `rounded-mosaic`, `abstract-glyphs`, `topographic`, `looping-lines`, `retro-geometry`.

## Features

The patterns have transparent backgrounds and use a generated set of vector paths only. Each pattern supports colors from the current NativeKit light/dark theme, system-mode selection, semantic tones, custom hexadecimal palettes, intensity/opacity, scale, rotation and cover/contain/stretch fitting. Optional gradient backgrounds sit **under** the vector layer.

Subtle ambient patterns are the default (10% opacity). Stronger `vibrant`, `ocean`, `sunset`, `forest`, `brand` and `original` palettes are opt-in. Graphics are decorative and excluded from screen readers.

## Public components

`PatternProvider`, `PatternBackdrop`, `PatternCanvas`, `PatternSurface`, `PatternSheetSurface`, `PatternSection`, `PatternPlaceholder`, `PatternEdge`, `PatternDivider`.

Example:

```tsx
<PatternProvider defaults={{pattern:"topographic", intensity:"ambient"}}>
  <PatternSurface level="raised" gradient="soft" palette="auto">
    <HeadingAndContent />
    <PatternEdge edge="bottom" pattern="looping-lines" intensity="subtle" />
  </PatternSurface>
</PatternProvider>
```

`PatternSheetSurface` is a *visual sheet surface*, not a modal. Embed `PatternBackdrop` in NativeKit's BottomSheet for modal interactions.

## Peer dependencies and assets

The package needs React, React Native, `@uvse/nativekit` and `react-native-svg` as peers. It ships the six compiled geometries in its `.tgz`; it requires no SVG loader, runtime XML sanitizer, network images or NativeWind.

**Sanitization note:** the original files used masks and fixed background rectangles, which were removed to allow transparent compositing. The sixth SVG included an embedded raster texture and vector gradients; these were removed or approximated with recolorable solid geometry. The artwork may therefore differ slightly from the original. Origin/file names are tracked in `patternCatalog`.

Read [docs/patterns.md](../../docs/patterns.md). This is source implementation only: run TypeScript, Metro/Expo Android+iOS, dark/light, large text, device and performance checks before release.
