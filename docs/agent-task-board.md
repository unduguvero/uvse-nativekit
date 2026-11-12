# Agent task board — advanced NativeKit follow-up

## Added on feat/nativekit-foundation-20261111
- Searchable single/multi selects and controlled numeric/currency string entry
- ISO date/time inputs with consumer-injected native picker adapters
- Client-side sortable/filterable/paginated VirtualizedDataTable and MasterDetail
- Timeline, command palette, simple inline popover, long-press tooltip, notification center
- Banner, Snackbar and error boundary
- Shimmer skeleton, animated progress/entrance, gradient backgrounds/actions/image cards, donut SVG charts
- Workflow branching graph helpers, draft contracts, resume prompt, guided onboarding carousel, approval and job-progress panels
- Toast deduplication, update API, persistent loading state and supplied safe-area offset
- Advanced Expo showcase screens and isolated .tgz consumer export script

## P0 — verification and safety
1. Resolve GitHub Actions startup_failure (no jobs spawned).
2. Run Node 24 / pnpm 12 installation, build, TypeScript, unit tests and archive verification.
3. Fix all compiler and Metro issues before merging.
4. Validate packed standalone Android/iOS exports and app installation; generate/commit reproducible lockfile.
5. Test Android phone/tablet and iOS iPhone/iPad; reduced motion and TalkBack/VoiceOver.
6. Validate input/autofill, keyboard focus, touch targets, date/time adapters and permission boundaries.

## P1 — harden advanced components
- Native modal date/time picker adapters with host demo, localization and timezone handling
- Chart legends/tooltips, semantic color patterns, zero/negative series, responsive dimensions
- Query-driven remote table adapter, sticky headers and accessibility for virtualized rows
- True popover/tooltip positioning, portals, focus trapping and keyboard escape/hover
- Advanced bottom-sheet gesture API and toast gestures/priority queue/notifications
- Onboarding spotlight targets, draft persistence and conflict UI, graph cycle detection
- Component variants/tests for empty/loading/error/success in each advanced surface
- NativeWind \`className\` override contract and packed consumption

## P2 — release engineering
- Visual regression, screen reader automation, license/SBOM checks and CI traceability
- Expo 58 (current at time of review) compatibility matrix and migration decision; current showcase targets patched SDK 57
- Default gallery images/SVG illustrations with redistribution rights and descriptions
- Versioned prerelease tarballs, changelog and consumer migration notes

Each agent PR updates source, barrel, tests, showcase, catalogue, status and the accepted device results. Implemented source is not verified production.

## Identity, consent, documents and bulk-upload follow-up
Source implemented: brand provider/logo/header, new font roles, sections, HTTPS link family, recovery-code/consent UI, fifth nativekit-files tarball with upload queue and download actions. Remaining work: full TS/Metro validation, real picker and transfer adapters in consumers, resumable and offline persistent upload protocol, secure screenshot/clipboard behavior, consent API evidence, native file download/share, visual/a11y tests, and 5-artifact packaging verification. Use .agents/skills/nativekit-identity-security and nativekit-file-transfers.

## Optional motion / accessibility / tree / icons follow-up
Source added: three optional packages, modular Ionicons subpath, base Tree gallery and separate native Expo example with original Lottie JSON. Build scripts target eight .tgz archives. Regular isolated consumer expects six; native suite expects eight.

P0: resolve GitHub Actions startup_failure, install/build/typecheck/test, verify packed Android/iOS JS exports and actual native prebuild/run binaries, test TalkBack/VoiceOver/keyboard, Lottie/reduced motion and font icons. P1: benchmark tree at 1k/10k/50k nodes and compare react-native-tree-multi-select 3.0.6 in an isolated app. P2: benchmark expo-charts separately; evaluate staged SDK 58 migration. Use docs/native-integrations.md and agent skills.

## Pattern package and core variant phase
Source committed: six vector-only generated SVGs, palette/opacity/theme/gradient resolver, ninth package, PatternProvider/Backdrop/Canvas/Surface/Sheet/Section/Edge/Divider/Placeholder, pure tests, and Expo Patterns gallery. Button/Card/TextField gained shared typed size/tone/shape/density variants plus resolver tests and Variants gallery.

P0: typecheck and pack nine archives, run seven-base and nine-native isolated consumers, fix any compiler/runtime errors, inspect SVG rendering and contrast on real devices. P1: benchmark SVG path/clip memory and implement pattern screenshot baselines; standardize remaining component families with common variant recipes and accessible interactive state. P2: optional gradient/blur/animated transitions with reduced motion and density-aware layout stories. Skills: nativekit-svg-patterns and nativekit-component-variants.

Variant follow-up expansion: source implements Badge soft/solid/outline/subtle sizes and tones; ProgressBar sizes/tone/shape; Dialog alert/confirm/destructive/form sizes/density/busy; BottomSheet heights; Tabs underline/pill/segmented; ToastProvider top/bottom placement. Native accessibility/gesture/keyboard and full visual-regression validation remain P0/P1.

## Palette, brand and reference UI expansion
Ten source packages now include an optional logo package. Palette presets contain all eight palettes, 40 user swatches and 440 stops; provider/selector supports system mode. Core has connected button groups, Avatar variants/stacks, PeopleDirectory, WelcomeScreen, WidgetGrid/Shell and metric/people/quick-action widgets. People & Theme gallery exercises these with illustrative data.

P0: CI startup_failure resolution, compile/TypeScript/tests and ten tarball smoke. P1: phone/tablet screenshots for all palette/theme combinations, vector logo render/focus, contrast and button/people/widget accessibility. P2: app-owned remote people paging, role/invitation CRUD, persisted palette preference, saved widget layouts. See docs/people-widgets-branding.md and skill nativekit-people-branding.
