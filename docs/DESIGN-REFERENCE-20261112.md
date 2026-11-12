# UVSE NativeKit — visual reference migration

## Basis

Supplied user reference: `mianni_nativekit_interactive_screens(1).html` (2026-11-12).
The HTML was inspected and rendered on desktop, tablet and phone. We replicate its
**design language**, not its retail/POS routes, customer data or Mianni branding.

Source HTML is **not copied into the repository**. The new NativeKit showcase is
an independent React Native screen implementation using sample CBO/group/member data.

## Reference design language and native mapping

| HTML styling | NativeKit semantic mapping | Target |
|---|---|---|
| `--page: #EAF0F7` | Outer preview backdrop when needed | Pale blue-gray |
| `--canvas: #F6F8FC` | `NativeKitTheme.colors.canvas`, Tailwind `bg-background` | Calm application background |
| `--surface: #FFFFFF` | `surface`, Gluestack `bg-card` | Elevated functional cards |
| `--surface2: #F0F4F9` | `inset`, `bg-secondary` | Search fields and quieter panes |
| `--text: #152639` | `foreground` | High contrast content |
| `--sub: #6D7B8D` | `muted` | Secondary text and metadata |
| `--stroke: #E4EAF1` | `border` | Subtle hairline divisions |
| `--primary: #24649A` | `primary`, Gluestack `bg-primary` | Focus and primary actions |
| `--bluewash: #E8F2FC` | `secondary` | Selected navigation |
| `--green: #108568` | `success` semantic role | Confirmations only |
| `--orange: #AA7128` | `warning` semantic role | Needs-attention state |
| `--red: #BA4C52` | `danger` semantic role | Destructive/error state |
| Cards radius 16px | `rounded-2xl` / NativeKit radius | Soft cards, no exaggerated outlines |
| Double-layer soft shadows | RN elevation + small blur shadows | Light layers, not heavy glassmorphism |
| Hero blue-to-teal gradient | Local `react-native-svg` gradient | Blue-to-teal operational hero |
| Decorative contour topography | Locally generated SVG contour paths | Ambient, not distracting |
| IBM Plex Sans/Inter/Fira Code | Target font roles in token contract | Expo Google Fonts runtime loader integrated; exact typography QA pending |

## Layout contract

- Tablet/expanded screens: 228px sidebar with **Community**, **Finance & Activity**,
  **Workspace** nav groups; white 64px top toolbar; generous but compact cards.
- Phone screens: no sidebar, 5-item safe-area bottom navigation with icons and labels.
- Window-width breakpoint: 820 logical points; dynamic `useWindowDimensions`, not OS-based detection.
- Dashboard: eyebrow, role-aware greeting, action, hero, four metric cards, split insights
  and approval/focus area. Additional screens show meaningful inputs, people and lists.
- Content hierarchy: dark strong headings, quiet captions, small color-coded state pills,
  high-contrast blue primary actions, restrained padding.
- Component lab: keep all galleries reachable from `showcase` including forms,
  workflows, file previews, SVG patterns, component variants and trees.

## Technical integration

- The showcase uses genuine gluestack-ui v5 **source-first components** copied from
  the upstream project, with MIT license under `third_party/`.
- `@gluestack-ui/core` supplies interaction primitives; `@gluestack-ui/utils`
  supports variants; NativeWind v5 and Tailwind CSS v4 produce utility styles.
- Expo wraps Gluestack's provider and the preserved generic `NativeKitProvider`.
- Generic library packages remain usable without NativeWind; the showcase owns its
  optional CSS pipeline. Exporting Gluestack widgets to consuming mobile applications
  is a separate packaging/consumer-acceptance task.

## Remaining parity and acceptance

1. Review runtime-loaded IBM Plex Sans, Inter and Fira Code on native devices. Confirm fonts load, render cleanly, and have adequate size/contrast.
2. Verify responsive density at widths 360, 390, 415, 820, 950, 1366 and 1640.
3. Check phone landscape, Android back behavior, tablet resize, focus traversal,
   dynamic text, system dark mode and contrast.
4. Screenshots on real Samsung Android and tablet emulator; compare visual rhythm
   to the supplied HTML reference.
5. Reconcile class tokens and runtime semantic tokens across palettes.
6. Confirm no simulated approvals, financial decisions or invitations are reported as
   server successes.
7. Run Expo SDK 58 compatible installation/lockfile, TypeScript, native builds and packed
   consumer tests before promoting to main.

**Status:** styling and Gluestack source integration committed; screenshots, builds,
native validations and performance measurements remain unverified.

## Cross-package visual consistency

Workflow, file, tree, chart, brand, pattern, motion and accessibility UI now uses the same Gluestack Box layout substrate and semantic blue-gray theme. SVG patterns and charts remain vector-based; the icon package inherits semantic colors rather than introducing a second styling layer. Both Expo apps reference the central styles.css. Visual screenshot parity is still pending.
