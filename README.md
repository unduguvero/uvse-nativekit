# UVSE NativeKit

An independent TypeScript design system for **Undugu Vero** Android, iOS and responsive tablet applications. Built on React Native and Expo. A production-style showcase demonstrates the components in a realistic community workspace, with **explicitly mock data and local-only interactions**.

> **Release status: pre-release migration branch.** The source has been ported, but CI, strict RN 0.88 type checks, packed-consumer tests, the refreshed pnpm lockfile, native builds, visual accessibility review and device acceptance are not yet verified. Do not tag or publish as production-ready until the gates in [STATUS.md](STATUS.md) are green.

## Package inventory

| Package | Purpose |
|---|---|
| `@uvse/nativekit` | Core theme, responsive layouts, forms, states, data, navigation and feedback |
| `@uvse/nativekit-workflows` | Generic wizard and workflow utilities |
| `@uvse/nativekit-charts` | SVG metrics and accessible chart primitives |
| `@uvse/nativekit-icons` | Optional icon adapters |
| `@uvse/nativekit-files` | Generic file picker, queue and progress UI |
| `@uvse/nativekit-tree` | Searchable hierarchical selection |
| `@uvse/nativekit-motion` | Optional Lottie and reduced-motion fallbacks |
| `@uvse/nativekit-a11y` | Optional native accessibility integrations |
| `@uvse/nativekit-patterns` | Token-driven vector patterns |
| `@uvse/nativekit-brand-uvse` | Original optional UVSE vector identity |

The **generic packages must not embed** financial policies, organization access rules, credentials, API endpoints, Mpesa logic, approval decisions, or real notifications. UVSE apps and `uvse-api` own those responsibilities.

## Technology baseline (2026-11-12)

- Node.js 24, Corepack, pnpm 12.9.1 and TypeScript.
- Expo SDK 58, React Native 0.88.1, React 19.3.0.
- Expo-managed: SVG 15.16.0, Safe Area ~5.11.1, Reanimated 4.7.1, Worklets ~0.13, System UI ~58.0.7.
- NativeWind is **optional** at the library integration boundary; the showcase uses deterministic React Native styling and no Tailwind runtime.
- Six hundred or more components are **not** claimed. Review `docs/component-catalog.md` and `STATUS.md` for the source inventory and verification gaps.

## Quick start

```bash
git clone git@github.com:miannilisso/uvse-nativekit.git
cd uvse-nativekit
git switch feat/uvse-nativekit-foundation-20261112
corepack enable
corepack pnpm install --no-frozen-lockfile
corepack pnpm install --lockfile-only
# Commit the regenerated pnpm-lock.yaml before enabling frozen CI installs.
corepack pnpm icons:generate
corepack pnpm build
corepack pnpm typecheck
corepack pnpm test
corepack pnpm --filter @uvse/nativekit-showcase typecheck
corepack pnpm --filter @uvse/nativekit-native-integrations typecheck
corepack pnpm --filter @uvse/nativekit-showcase exec expo install --check
corepack pnpm showcase
```

**The current committed lockfile belongs to the previous SDK 57 dependency graph.** Regeneration and native installation checks are not optional release gates. The GitHub Action intentionally uses `--frozen-lockfile` so the migration remains red until this is resolved.

For the Samsung device:

```bash
adb devices -l
corepack pnpm icons:generate
corepack pnpm --filter @uvse/nativekit-showcase android
```

The default Expo showcase is safe for Expo Go where supported. `examples/native-integrations` uses additional native modules and must be evaluated in a development build.

## Showcase navigation

- **Phone**: safe-area-aware bottom navigation for Overview, Communities, Wallets, Inbox and Library; appearance is available from the avatar.
- **Tablet/expanded**: persistent navigation sidebar, member directory, spacious metric tiles and split dashboard sections.
- Component library: Essentials, People & Theme, Advanced, Workflows, Identity & Files, Patterns, Variants, Trees and Graphics.
- Mock approvals and transfers never mutate a backend. Review status is local-only and labeled as such.

## Release path

Read [UVSE implementation and validation](docs/UVSE-IMPLEMENTATION.md), [status](STATUS.md), [architecture](docs/architecture.md), [distribution](docs/distribution.md), and [agent contract](AGENTS.md). Use `pnpm pack:local` and SHA256 checksums for offline consumer integration until a private registry is configured.

## Gluestack UI v5, NativeWind v5 and reference design

The updated Expo showcase is now a source-first **gluestack-ui v5** integration:
`@gluestack-ui/core`, `@gluestack-ui/utils`, NativeWind v5 preview
and Tailwind CSS v4. The official MIT-licensed source for Button,
Box, Card, Text and GluestackUIProvider is checked into
`examples/expo-showcase/components/ui/`; see `third_party/`.

The dashboard follows the supplied interactive HTML reference using a pale
blue-gray canvas, navy headings, blue interactive accents, subtle elevation,
grouped tablet navigation, phone bottom tabs and an original blue-to-teal
topographic SVG hero. See [visual design mapping](docs/DESIGN-REFERENCE-20261112.md).

**Scope:** Gluestack primitives are integrated into the showcase, not yet
published as portable `@uvse` Gluestack adapters. The ten original library
packages remain framework-neutral. NativeWind v5 is a **preview** package,
and this is still an unverified migration; do not assume production readiness
because Gluestack UI v5 itself is stable.

The showcase uses licensed Expo Google Fonts for the reference's typography:
IBM Plex Sans (headings), Inter (body) and Fira Code (monospaced numbers).
Font files are resolved through package dependencies and are not copied into
this repository. The `expo-font` hook provides a system-font fallback on error.

Package changes require a new `pnpm-lock.yaml`, Expo compatibility checks,
typecheck, device inspection and packed consumers. `pnpm verify:showcase-source`
performs source-contract assertions only, not native tests.

## Source provenance and license

Independent port of the generic library foundation from private `miannilisso/mianni-nativekit` at `4491466741ebf7d33b6d30d9fcbfc1c241a463b9` (2026-11-12). The port transfers 219 UTF-8 files; generated Android artifacts, bundled debug signing material, and Mianni launcher bitmap assets were deliberately excluded. UVSE branding is original and built by script.

Internal development; `UNLICENSED`. Review third-party licenses before publishing.
