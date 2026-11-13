# UVSE NativeKit design system

Gluestack UI v5 source-first components, NativeWind v5 RC1 and CSS-first Tailwind v4 supply the foundation. The component package publishes palette variables and source paths for compiled components. Its unified NativeKitUIProvider scopes live semantic tokens for the native UI.

## Uploaded palette presets and UVSE identity
The eight palettes from palettes.css are ingested as a collision-safe TypeScript catalog with 40 swatches and 440 shade stops. NativeKitProvider accepts palette and light/dark/system; brand, patterns, cards and focus state inherit semantic tokens. Each palette now derives a **complete light/dark semantic skin**: canvas, card surface, raised and inset backgrounds, foreground/muted text, primary and secondary actions, borders, focus, skeletons and overlay. Unlike the original accent-only resolver, all meaningful UI surfaces—including charts, hero, onboarding and dock—react to the palette picker. Critical error/warning/success colors are not redefined by decorative palettes. Palette selection and persistence are controlled by consuming apps. Accessible color pairs require an on-device audit beyond the primary/onPrimary pure contrast test.

The original UVSE-specific vector identity is available only in optional @uvse/nativekit-brand-uvse, which provides a recolorable vector mark; no UVSE-specific logo ships in generic core. The core BrandProvider accepts an app-controlled logoRenderer to accommodate tenant logos or animated brand assets. The optional UVSE mark is a standalone vector; no Mianni logo or launcher bitmap is reused.

The 30 mobile.zip JPEGs were studied for visual direction: minimal login/register, welcome/onboarding, people and avatar stacks, finance-style KPI widgets, category cards, verification code inputs and confirmation sheets. Do not ship those source reference images as library artwork.

## Default UVSE palette and former blue theme (2026-11-13)

- **UVSE (default)** copies all 24 primitive colors from
  [`@uvse/design-tokens`](https://github.com/miannilisso/uvse-design-tokens/blob/main/src/palette.json)
  at upstream commit `34bc989`. Brand semantics use White Chalk and Emerald Green
  in light mode, Blind Forest and Sneezeweeds Gold in dark mode. Missing UI-only
  roles (focus borders, skeleton, secondary) are derived from these colors.
- **Classic Blue** is the earlier blue showcase theme renamed and retained as
  a selectable palette. The eight previously supplied palettes remain unchanged.
- The old `palette="default"` API is supported as a compatibility alias for UVSE.
  Providers default to `palette="uvse"`; appearance picker shows names.
- Typography stays IBM Plex Sans / Inter / Fira Code in the showcase; the older
  design-token typography definitions have not been substituted.
- Generic NativeKit theme primitives and status semantics remain available.
  The static CSS fallback uses UVSE colors and runtime NativeWind `vars()`
  continues to handle palette/mode switching without importing web-only CSS.
- Token colors are **copied intentionally**, not linked to a package runtime
  dependency. Changes upstream require manual snapshot refresh and tests.
