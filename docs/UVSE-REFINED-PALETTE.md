# UVSE Refined palette — 2026-11-13

## Purpose

Resolve the pale-beige/light-mode flattening and dark forest-green compression
observed in Samsung Galaxy A16 screenshots, using the user's green, mint, white,
and gold mobile/dashboard references. **UVSE remains the default palette ID.**

This is a **semantic mapping refresh**, not a change to the canonical 24 brand
colors copied from `uvse-design-tokens` in `uvse-brand.ts`. New UI-specific
roles are deliberate derived values. `Classic Blue` and all eight numbered
palette options retain their previous IDs, source swatches, and selection logic.

## Final color contract

| Semantic role | Light | Dark | Usage |
| --- | --- | --- | --- |
| canvas | `#EAF3EE` | `#0F1A16` | page background |
| surface | `#FFFFFF` | `#152722` | cards and navigation |
| raised | `#F7FAF8` | `#1D332C` | elevated detail cards |
| inset | `#EDF2EF` | `#12211D` | fields and contained panels |
| foreground | `#1C1F1D` | `#F4F7F4` | main text |
| muted | `#55635C` | `#C7D4CC` | secondary text |
| primary | `#0F6A4F` | `#3FA37C` | primary actions |
| onPrimary | `#FFFFFF` | `#08110E` | primary action ink |
| secondary | `#DDEAE3` | `#234238` | selected rows/pills and nav |
| onSecondary | `#184536` | `#F4F7F4` | selected-state ink |
| accent | `#D4A72C` | `#E1B63A` | deliberate gold highlights |
| onAccent | `#1C1F1D` | `#1C1F1D` | high-contrast gold ink |
| border | `#D4E0D8` | `#274238` | decorative separators |
| borderStrong | `#758F80` | `#749582` | essential input boundaries |
| focus | `#0F6A4F` | `#5AC497` | focus / active indicator |
| skeleton | `#DDE8E1` | `#2B453A` | loading shape |
| overlay | `rgba(12,32,25,0.58)` | `rgba(0,10,6,0.72)` | dimming |

The `accent` / `onAccent` pair is now part of the generic NativeKit semantic
contract, so NativeWind's `--accent` is not merely an alias of `--secondary`.
The generic theme has safe blue defaults and numbered palettes derive their own
contrasting accent pair; no UVSE dependency is added to generic core.

## Interaction and component rules

- **Hierarchy**: white cards over mint canvas in light mode; dark panels rise
  from deeper canvas using raised and subtle borders in dark mode.
- **Gold**: limited to important calls to action, such as the illustrative
  wallet Deposit shortcut, and one analytics series. Never substitute `warning`
  for a decorative gold accent.
- **Navigation**: selected background uses `secondary`; selected labels and
  icon renderers use `onSecondary`, not `primary` in dark mode.
- **Charts**: primary, gold accent, info blue and a blended teal series, with
  labels/values to make the chart interpretable without relying on color alone.
- **Typography**: IBM Plex Sans headings, Inter body, Fira Code numeric/mono.
  No changes to font assets or loading in this palette work.
- **Icons**: generated Expo launcher gradient uses Emerald Green -> Refined
  primary; UVSE vector mark strokes derive black/white from fill contrast.
- **Accessibility**: status success/warning/danger/info colors remain semantic
  and unchanged; strong input borders target WCAG non-text 3:1; body text
  and action ink target 4.5:1 on their applied surfaces.

## Verification commands

```bash
cd /home/mianni/Projects/unduguvero/uvse-nativekit
corepack pnpm verify
corepack pnpm --filter @uvse/nativekit-showcase typecheck
corepack pnpm --filter @uvse/nativekit-showcase android
git status -sb
```

### Android review required

Check Overview, communities, people, wallets, analytics, onboarding, dialogs,
inputs, bottom navigation and palette picker in **Light, Dark and System** modes
on Samsung SM_A165F. Switch from UVSE to Classic Blue and every Palette 1–8,
then back to UVSE; verify no selected/hover/disabled state becomes unreadable.
Check font rendering, device font scaling, overlays and Android status bar.
A passing source-only test is **not** Android acceptance.

If relocating the workspace leaves stale generated Gradle paths, safely
regenerate the ignored Expo `android/` tree with `expo prebuild --platform
android --clean --no-install` after confirming it has no local native edits.
