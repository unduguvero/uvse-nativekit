# UVSE NativeKit design system

Gluestack UI v5 source-first components, NativeWind v5 RC1 and CSS-first Tailwind v4 supply the foundation. The component package publishes palette variables and source paths for compiled components. Its unified NativeKitUIProvider scopes live semantic tokens for the native UI.

## Uploaded palette presets and UVSE identity
The eight palettes from palettes.css are ingested as a collision-safe TypeScript catalog with 40 swatches and 440 shade stops. NativeKitProvider accepts palette and light/dark/system; brand, patterns, cards and focus state inherit semantic tokens. Each palette now derives a **complete light/dark semantic skin**: canvas, card surface, raised and inset backgrounds, foreground/muted text, primary and secondary actions, borders, focus, skeletons and overlay. Unlike the original accent-only resolver, all meaningful UI surfaces—including charts, hero, onboarding and dock—react to the palette picker. Critical error/warning/success colors are not redefined by decorative palettes. Palette selection and persistence are controlled by consuming apps. Accessible color pairs require an on-device audit beyond the primary/onPrimary pure contrast test.

The original UVSE-specific vector identity is available only in optional @uvse/nativekit-brand-uvse, which provides a recolorable vector mark; no UVSE-specific logo ships in generic core. The core BrandProvider accepts an app-controlled logoRenderer to accommodate tenant logos or animated brand assets. The optional UVSE mark is a standalone vector; no Mianni logo or launcher bitmap is reused.

The 30 mobile.zip JPEGs were studied for visual direction: minimal login/register, welcome/onboarding, people and avatar stacks, finance-style KPI widgets, category cards, verification code inputs and confirmation sheets. Do not ship those source reference images as library artwork.

## UVSE Refined default and Classic Blue (2026-11-13)

The default `uvse` palette now uses **UVSE Refined** semantic assignments:
pale mint (`#EAF3EE`) canvas, white card surfaces, forest-green hero/actions,
distinct raised/inset layers, and a restrained gold `accent/onAccent` pair.
Dark mode uses deep forest canvas (`#0F1A16`) with progressively lighter
card/raised surfaces, mint actions and light text.

All 24 immutable source brand swatches remain copied exactly from
[`uvse-design-tokens`](https://github.com/miannilisso/uvse-design-tokens/blob/main/src/palette.json),
upstream commit `34bc989`; the semantic values are independent,
accessibility-driven adaptations, not an upstream palette rewrite.

`classic-blue` retains the previous blue showroom mapping. The eight
previously supplied numbered palettes and legacy `palette="default"` alias
remain available. The default theme name remains `uvse`.

Selected navigation now uses its `onSecondary` foreground, gold charts and
wallet actions use `accent/onAccent`, and logo strokes pick contrast-aware
ink. Runtime NativeWind `vars()` stays authoritative for palette switching;
the CSS light/dark fallback reflects the same UVSE Refined values.

IBM Plex Sans / Inter / Fira Code remain the showcase font stack.

See [UVSE-REFINED-PALETTE.md](UVSE-REFINED-PALETTE.md) for all semantic
values, intent, contrast thresholds and Android QA instructions.
