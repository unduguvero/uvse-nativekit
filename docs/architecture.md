# Architecture and repository boundaries

The nativekit repository is a **pnpm workspace used to build distributable libraries**, not a dependency of any one UVSE app. There are no production consumers yet. Future UVSE mobile applications can consume verified, versioned artifacts from this repository.

## Dependency direction
- @uvse/nativekit: React + React Native peer dependencies; semantic theme and state primitives.
- @uvse/nativekit-workflows: peers on core; no business services.
- @uvse/nativekit-charts: peers on core and react-native-svg.
- @uvse/nativekit-icons: peers on core and lucide-react-native / react-native-svg.
- examples/expo-showcase: development-only host depending on workspace builds.

Core components now use source-first Gluestack v5 primitives with NativeWind v5 and Tailwind v4; explicit lib class scanning is published in `@uvse/nativekit/styles.css`. React/RN remain peers; optional domain workflows and graphical modules extend the component foundation.

## Responsibility matrix
- NativeKit: visual state, theme, generic controls, interaction patterns and accessibility.
- NativeKit-workflows: pure transition rules and visual workflow controller; does not persist or authorize.
- UVSE design-tokens: brand JSON and generated native adapter (future task).
- UVSE mobile app packages: app branding, auth sessions, typed API client, navigation, offline drafts and use-case orchestration.
- FastAPI backend: identity, authorization, organizations, community organizations, membership, wallet funds, approvals, audit and authoritative workflow completion.

## Responsive model
Compact (<600 dp), medium (600–839 dp) and expanded (>=840 dp) based on **available logical width** rather than device type. App shell can use bottom navigation or a rail/sidebar; components must also honor accessibility font scaling and orientation changes.

## Security model
A NativeKit Button can request an action; it cannot approve one. Completed workflows/receipts must only reflect verified backend state. Pending synchronization is separately shown; no client-supplied role/tenant identifier can confer permission.

## Dependency upgrade policy
Pin Expo SDK / React Native / React / SVG / Worklets and the exact NativeWind 5 RC1/react-native-css RC1 pair in each consuming app; the RC remains pre-production until validated. React and native packages must be singleton peers. Do not deep-import internal package files.

## Packaging
Each package compiles TS/TSX to JavaScript and d.ts using tsc; npm pack creates .tgz. Validation must inspect packed exports and use an independent Metro consumer. See distribution guide.

NativeWind v5 is now the core styling engine. The old v4 Tailwind preset export was removed; package consumers import `@uvse/nativekit/styles.css` through Tailwind v4 and use `NativeKitUIProvider` for runtime semantic palettes.

## Advanced package design
The advanced fields, tables, overlays, error-boundaries, metrics and feedback live in core. SVG charts and image/gradient graphics live in the optional charts package (react-native-svg peer). Workflow draft schemas and conditional journey definitions live in workflows. See docs/advanced-components.md for exact scope, adapters and unresolved production gaps. The workspace targets Expo SDK 58 / RN 0.88 / React 19.3; its exact compatibility and native acceptance remain release gates.

## Optional native and large-tree modules
- Core NativeKit imports no Lottie, native a11y plugin, font-icon family or third-party tree implementation.
- `@uvse/nativekit-tree` uses generic IDs, controlled selection and FlatList. It is not an authorization decision service.
- `@uvse/nativekit-motion` wraps Lottie 7.5.x with static reduced-motion fallback.
- `@uvse/nativekit-a11y` wraps react-native-a11y 0.9.x. Expo native prebuild/dev build required; not Expo Go.
- `@uvse/nativekit-icons/ionicons` is a separate optional modern font-icon subpath; base Lucide remains unchanged.
- Expo SDK 58 / RN 0.88.1 / React 19.3.0 is the workspace baseline; NativeWind v5 RC1 compatibility remains a separate acceptance gate.
- Baseline Expo Showcase and native-integrations example are separate. See docs/native-integrations.md.

## Nine-package pattern/variant direction
`@uvse/nativekit-patterns` is an independently packaged optional React Native + react-native-svg peer library. It imports theme tokens from core, sanitized local SVG geometry from generated TypeScript modules, and renders transparent pattern shapes as decoration underneath application content. It does not import a server, NativeWind compiler, image loader, canvas/raster library, or arbitrary untrusted XML. Ambient opacity is the default; stronger presets are explicit. App-level NativeKitProvider controls semantic theme mode and brand overrides.

Core `variant-contract.ts` centralizes typed sizes, density, shape, tone and form validation recipe logic. Button, Card and TextField now consume these recipes. Subsequent component families will adopt only relevant dimensions. See docs/patterns.md and docs/variants.md.

## Extension UI migration

The source-first Gluestack layer belongs exclusively to `@uvse/nativekit`; supporting modules consume it through `@uvse/nativekit/ui/*` and add their specialized data logic. Every package now declares `>=0.2.0-alpha.1 <1.0.0` for the core. Tailwind v4 utilities from extensions are safelisted in the core stylesheet so optional pnpm isolated package locations cannot silently strip them. One Metro/PostCSS/NativeWind pipeline exists per consuming Expo app, not per library package. See `EXTENSION-MIGRATION.md`.

## Core source layers and public entrypoints

```text
packages/nativekit/src/
├── ui/                         # Gluestack-owned primitive families
├── components/<responsibility>/ # NativeKit compositions
├── theme/                      # Semantic tokens, breakpoints, variant recipes
├── providers/                  # NativeKit and unified Gluestack providers
├── utils/                      # Pure input, table, toast, state and link helpers
├── theme.ts                    # Compatibility barrel for the theme subpath
├── ui-provider.tsx             # Compatibility barrel for the provider subpath
└── index.ts                    # Public root convenience exports
```

`components/` currently uses `buttons`, `inputs`, `navigation`, `layouts`,
`data-display`, `feedback`, `overlays`, `people`, `identity`, `motion` and
`widgets`. There is intentionally no empty `forms/`, `hooks/` or `types/` folder:
field components and their public types stay with their owning component, and
the current generic hooks remain with the component subsystem that owns them.
This keeps ownership discoverable without fragmenting the source.

The dependency direction is one-way:

```text
Expo / React Native host
   ├── imports @uvse/nativekit/components/<category>
   ├── imports @uvse/nativekit/ui/<family>
   ├── initializes NativeKitUIProvider and styles.css
   └── may import an optional @uvse/nativekit-* package
                    |
Compositions ──────> UI primitives
       ^                    ^
       └──── theme tokens ──┘
                    |
               React Native
```

The theme layer does not depend on either UI layer. Providers can compose
theme, Gluestack context and feedback, but component folders must not import
their own category barrel internally. A component uses a relative import to a
specific dependency; a primitive must never import a composition. This avoids
cycles and broad inferred declaration types.

### Public imports

- `@uvse/nativekit/ui/<family>` and `@uvse/nativekit/ui`: foundational primitives.
- `@uvse/nativekit/components/<category>` and `/components`: compositions.
- `@uvse/nativekit/providers`, `/theme`, `/utils`: supporting APIs.
- `@uvse/nativekit` is a convenience barrel and preserves the
  `PrimitiveButtonGroup` alias for the Gluestack primitive.
- `@uvse/nativekit/styles.css` is the package Tailwind v4 stylesheet.

The component registry in the root [README](../README.md) is generated from
source exports and optional package manifests. Run
`pnpm verify:component-inventory` in verification; use
`pnpm verify:component-inventory:write` only when intentionally regenerating
the registry after source changes.

### Button and group ownership

| API | Responsibility | Import |
| --- | --- | --- |
| `Button` (UI primitive) | Gluestack composition structure and primitive state | `@uvse/nativekit/ui/button` |
| `Button` / `IconButton` (NativeKit) | Token-aware app-standardized actions and accessible icon actions | `@uvse/nativekit/components/buttons` |
| `ToggleGroup` | Controlled single or multiple selection | `@uvse/nativekit/components/buttons` |
| `ActionGroup` | Independent action commands; no selected state | `@uvse/nativekit/components/buttons` |
| `ButtonGroup` (Gluestack) | Primitive grouping/layout | `@uvse/nativekit/ui/button`; root alias `PrimitiveButtonGroup` |

### Source migration record

No modules were removed because filename similarity alone did not establish
duplicate behavior. The old root-level component modules were relocated and
their dependencies/imports rebased as follows:

| Previous source module(s) | Responsibility directory |
| --- | --- |
| `controls.tsx`, `button-groups.tsx` | `components/buttons/` |
| `inputs.tsx`, `advanced-inputs.tsx`, `choices.tsx` | `components/inputs/` |
| `navigation.tsx`, `advanced-navigation.tsx`, `animated-tabs.tsx`, `more-navigation.tsx` | `components/navigation/` |
| `layout.tsx`, `sections.tsx`, `surface.tsx`, `welcome.tsx` | `components/layouts/` |
| `data.tsx`, `display.tsx`, `advanced-data.tsx` | `components/data-display/` |
| `feedback.tsx`, `notifications.tsx`, `extra-skeletons.tsx`, `error-boundary.tsx`, `screens.tsx`, `templates.tsx` | `components/feedback/` |
| `overlays.tsx`, `advanced-overlays.tsx` | `components/overlays/` |
| `branding.tsx`, `people.tsx`, `people-management.tsx`, `polish.tsx` | `components/people/` |
| `recovery.tsx`, `consent.tsx`, `consent-model.ts`, `links.tsx` | `components/identity/` |
| `motion.tsx`, `advanced-motion.tsx`, `entrances.tsx` | `components/motion/` |
| `widgets.tsx` | `components/widgets/` |
| `theme.ts`, `breakpoints.ts`, `variant-contract.ts`, `palette-presets.ts` | `theme/` (`src/theme.ts` remains a compatibility barrel) |
| `palette-selectors.tsx` | `components/theme/` (renderable appearance selectors) |
| `provider.tsx`, `ui-provider.tsx` | `providers/` (`src/ui-provider.tsx` remains a compatibility barrel) |
| `form-utils.ts`, `table-model.ts`, `toast-utils.ts`, `states.ts`, `widget-layout.ts`, `link-policy.ts` | `utils/` |

Public group names were made explicit: the former composed `ButtonGroup` is now
`ToggleGroup`, the former `ActionButtonGroup` is now `ActionGroup`, and the
former `GroupItem` type is now `ToggleItem`. The Gluestack primitive `ButtonGroup`
remains available from `@uvse/nativekit/ui/button` and is additionally exposed
from the root barrel as `PrimitiveButtonGroup`. These names distinguish
selection state, independent commands and primitive layout; no behavior was
removed. Showcase imports and documentation use the new names.

The source audit identified different composition responsibilities in
searchable selection, responsive tabs, paginated/virtualized data, feedback,
overlays, people presentation and generic identity UI. Those implementations
remain separate rather than being merged by name. The generated README
inventory is the canonical export-level registry; private helpers are grouped
by their owning source module there.
