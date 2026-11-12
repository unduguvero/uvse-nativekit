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
The advanced fields, tables, overlays, error-boundaries, metrics and feedback live in core. SVG charts and image/gradient graphics live in the optional charts package (react-native-svg peer). Workflow draft schemas and conditional journey definitions live in workflows. See docs/advanced-components.md for exact scope, adapters and unresolved production gaps. The showcase is on Expo 57.0.23+ / RN 0.86.3; check Expo's current SDK 58 migration separately rather than upgrading both apps untested.

## Optional native and large-tree modules
- Core NativeKit imports no Lottie, native a11y plugin, font-icon family or third-party tree implementation.
- `@uvse/nativekit-tree` uses generic IDs, controlled selection and FlatList. It is not an authorization decision service.
- `@uvse/nativekit-motion` wraps Lottie 7.5.x with static reduced-motion fallback.
- `@uvse/nativekit-a11y` wraps react-native-a11y 0.9.x. Expo native prebuild/dev build required; not Expo Go.
- `@uvse/nativekit-icons/ionicons` is a separate optional modern font-icon subpath; base Lucide remains unchanged.
- Expo SDK 57 / RN 0.86.3 is current baseline. SDK 58 / RN 0.88 is a separate tested migration.
- Baseline Expo Showcase and native-integrations example are separate. See docs/native-integrations.md.

## Nine-package pattern/variant direction
`@uvse/nativekit-patterns` is an independently packaged optional React Native + react-native-svg peer library. It imports theme tokens from core, sanitized local SVG geometry from generated TypeScript modules, and renders transparent pattern shapes as decoration underneath application content. It does not import a server, NativeWind compiler, image loader, canvas/raster library, or arbitrary untrusted XML. Ambient opacity is the default; stronger presets are explicit. App-level NativeKitProvider controls semantic theme mode and brand overrides.

Core `variant-contract.ts` centralizes typed sizes, density, shape, tone and form validation recipe logic. Button, Card and TextField now consume these recipes. Subsequent component families will adopt only relevant dimensions. See docs/patterns.md and docs/variants.md.

## Extension UI migration

The source-first Gluestack layer belongs exclusively to `@uvse/nativekit`; supporting modules consume it through `@uvse/nativekit/ui/*` and add their specialized data logic. Every package now declares `>=0.2.0-alpha.1 <1.0.0` for the core. Tailwind v4 utilities from extensions are safelisted in the core stylesheet so optional pnpm isolated package locations cannot silently strip them. One Metro/PostCSS/NativeWind pipeline exists per consuming Expo app, not per library package. See `EXTENSION-MIGRATION.md`.
