# UVSE NativeKit

Reusable, platform-native React Native UI foundations for Expo and bare React Native applications. **Independent of UVSE business APIs and roles.**

> Status: **foundation implementation / pre-release**. It is not yet certified as production-ready. Review [STATUS.md](STATUS.md) for implemented components, gaps and verification results.

## Packages

| Package | Responsibility |
| --- | --- |
| `@uvse/nativekit` | Theme, elevation, forms, feedback, screen states, navigation, adaptive layout and skeletons |
| `@uvse/nativekit-workflows` | Framework-independent workflow transitions plus React steppers, checklists and wizard controller |
| `@uvse/nativekit-charts` | Small SVG charts with accessible data summaries |
| `@uvse/nativekit-icons` | Optional Lucide icon adapter |
| `@uvse/nativekit-files` | Document/image selection UI, bulk upload queues, previews and download actions |
| `@uvse/nativekit-tree` | Controlled accessible hierarchical selection with search and virtualization |
| `@uvse/nativekit-motion` | Optional Lottie animation and status UI with reduced-motion fallback |
| `@uvse/nativekit-a11y` | Optional native focus trap, screen-reader and keyboard integrations |
| `@uvse/nativekit-patterns` | Six SVG decorations with token-driven colors, subtle themes, gradients and container-edge/surface compositions |
| `@uvse/nativekit-brand-uvse` | Optional recolorable UVSE SVG logo and brand identity helpers (core remains generic) |

The packages are **not published**. Build and use versioned `.tgz` archives with `pnpm pack:local`. The two UVSE mobile applications should consume the same checked-in tarball bytes, pinned by hash; see [docs/distribution.md](docs/distribution.md).

## Development

- Node 24, Corepack and pnpm 12.
- `corepack pnpm install`
- `corepack pnpm build`
- `corepack pnpm typecheck`
- `corepack pnpm test`
- `corepack pnpm pack:local`
- `corepack pnpm showcase` (Expo showcase; device validation still required)

Use `docs/requirements.md`, `docs/component-catalog.md`, `docs/architecture.md`, and `AGENTS.md` before contributing. Package versions, Expo SDK and NativeWind configuration must be tested in an actual packed-package consumer before a stable tag.

## Design principles

Semantic themes; subtle depth and layered surfaces; readable typography; accessible interaction and motion; phone/tablet adaptive layouts; persistent inline errors; no false success states; secure credential inputs; server-authoritative business workflows; no dependency on UVSE services.

## License

Internal/private development. No public-use license is granted by this README. Third-party licenses must be reviewed before any public distribution.

## Advanced pre-release gallery
The new components are described in [Advanced component APIs](docs/advanced-components.md). The Expo showcase includes Forms, Workflow, States, Advanced, Journeys and Media tabs. Validation instructions: `corepack pnpm verify && corepack pnpm pack:local && corepack pnpm smoke:packed:android && corepack pnpm smoke:packed:ios`. These have **not yet passed** in this session.

## Identity, consent and files
The feature branch adds branding, typography roles, recovery-code UI, versioned privacy/terms acceptance, links and sections. A fifth optional tarball supplies document/image upload, bulk upload, file preview and download actions. See [identity and file contracts](docs/identity-consent-files.md). File transport, native pickers, MFA decisions and consent evidence remain host/backend responsibilities.

## Optional motion, accessibility, icons and trees
There are now **nine source packages**. Core NativeKit does not require Lottie, react-native-a11y, a font icon family or tree vendor components. The normal Expo Showcase has a Tree tab; the separate `examples/native-integrations` app requires Expo prebuild or a native development build for Lottie, native focus control and modular Ionicons. See [native integration contract](docs/native-integrations.md).

The release scripts package nine local `.tgz` archives and verify their checksums. Baseline isolated consumer covers seven ordinary libraries; native integration consumer covers all nine. No tarballs are certified or published while GitHub Actions has not started jobs.

## Patterns and comprehensive component variants (phase 1)
The uploaded six SVGs have been converted to transparent, sanitized vector geometries under `@uvse/nativekit-patterns`. It supports token-driven ambient patterns, light/dark/system, palette presets and custom hex colors, gradients, scale, opacity, edges, surfaces, sheets, sections and placeholders. A typed component variation contract has begun with Button/IconButton, Card and TextField. The Expo showcase includes live `Patterns` and `Variants` tabs. Read [patterns](docs/patterns.md) and [variants](docs/variants.md). These are source-level additions; runtime acceptance and cross-family completion remain pending.

## New people, widgets and palette capabilities
- Core: ButtonGroup, ActionButtonGroup, richer Avatar variants, AvatarGroup, PersonCard, PeopleDirectory, WelcomeScreen, IntroHeader, WidgetShell/Grid, MetricWidget, QuickActionsWidget, PeopleWidget.
- Palettes: all eight user-supplied palettes and 440 shade stops; light/dark/system modes; controlled PaletteSelector and ThemeModeSelector. Default semantic design remains available.
- Branding: user-supplied UVSE vector mark in optional package, with semantic/color/size overrides and generic BrandProvider logoRenderer slot.
- See [people, widgets and branding guide](docs/people-widgets-branding.md). New Expo Showcase tab: People & Theme. Source only; no device certification.
