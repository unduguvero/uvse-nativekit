# UVSE NativeKit — verification and release status

Updated 2026-11-12. **Not production certified. No green CI/device acceptance claims are made here.**

| Area | Current status | Release gate |
|---|---|---|
| Source repository port | Completed on feature branch (219 text files) | Review all generic exports and sample content |
| Package namespace and brand | `@uvse/*`; dedicated UVSE vector mark | Verify every packaged entrypoint and original icon assets |
| Expo SDK baseline | Manifests upgraded to SDK 58 / RN 0.88 / React 19.3 | Regenerate pnpm lockfile, `expo install --check` |
| Gluestack UI v5 | 38 source-first families now owned by @uvse/nativekit, reused by showcase; core v0.2.0-alpha.1 | Verify dependencies, build, version compatibility and a11y |
| NativeWind v5 RC1 + Tailwind v4 | Exact RC1/react-native-css RC1 pair, shared stylesheet, runtime token bridge, Metro and PostCSS manifests committed | Validate Expo 58 compatibility and regenerate pnpm lockfile |
| Reference design | Blue-gray canvas, topographic hero, subtle cards, grouped sidebar, phone bottom bar | Screenshot parity on phone and tablet |
| Reference typography | Expo Google Fonts for IBM Plex Sans, Inter, Fira Code | Render and verify native glyphs and accessibility |
| Expo showcase shell | New phone bottom tabs, tablet sidebar, responsive dashboards | TS typecheck, Android/iOS builds, rotation and screenshots |
| Main showcase sections | Overview, groups, people, wallets, inbox, library and appearance | Test navigation, focus, overflow, localization and font scaling |
| Existing components | Core Button/Card/TextField/Switch/Avatar/Progress/StatusBadge, layouts and widgets now use Gluestack; remaining custom workflows extend these | Compile, interact and test on real devices |
| Native optional adapters | Preserved by source port | Dev-client Android and iOS acceptance |
| Generated launcher assets | Node zlib script added; no signing material copied | Run `pnpm icons:generate`; inspect 3 PNGs on device |
| Package distribution | Pack and checksum scripts copied | New packages built, tarballs installed in isolated consumer |
| Financial operations | Mock presentation only | UVSE API integration belongs to separate application, not this kit |
| CI | Workflow updated, not yet verified | Jobs actually start and all required checks pass |
| Security and accessibility | Guidelines supplied; implementation partially inherited | Manual WCAG review, no secret logging, dependency audit |
| Visual QA | Not run on physical tablet/iPhone | Snapshot gallery and real devices, light/dark, 200% font |

## Known blockers

1. **Stale `pnpm-lock.yaml`:** source contained SDK 57 resolutions; regenerate on Node 24/pnpm 12.9.1 after upgrading manifests, commit the new lock, then use `--frozen-lockfile`.
2. **Expo 58 strict React Native TypeScript migration:** original library was authored for RN 0.86; handle removed/deprecated APIs and strict host instance ref types. Run all source and showcase type checks.
3. **SDK-aligned third-party native dependencies:** confirm optional Lottie, accessibility, Ionicons and NativeKit packed consumer compatibility using clean development builds, not only Expo Go.
4. **CI startup:** GitHub Actions on the original repo had a startup failure. Confirm this repo can actually schedule jobs; zero jobs is not a passing test.
5. **Device QA:** phone, landscape/tablet, keyboard, reduced motion, dynamic text, VoiceOver/TalkBack, Android back handling, nav accessibility.
6. **Package security:** dependency and license review, SBOM, signed release artifacts, private registry setup or verified tarballs.

This status is intentionally conservative. Passing `expo export` does not prove an Android APK/iOS IPA builds or works on real hardware.

## 2026-11-12 reference HTML and Gluestack update

The attached interactive HTML was visually inspected at desktop/tablet/phone sizes.
See `docs/DESIGN-REFERENCE-20261112.md`. Gluestack's upstream MIT-licensed
source-first primitives were introduced into the **showcase only**; core UI
packages were deliberately not replaced with non-validated API wrappers.
NativeWind 5 remains a preview dependency even though Gluestack UI v5 is stable.

**Required before merge:** regenerate SDK 58 lockfile; check native peer versions,
compile Expo showcase, validate generated icons, pass Android/iOS native builds,
run a11y review, and resolve GitHub Actions startup_failure.


## Breaking core overhaul — 2026-11-12

- Migrated 38 Gluestack v5 source-first component families into `packages/nativekit/src/ui` and published deep subpath exports (`@uvse/nativekit/ui/button`, etc.). Duplicate components were removed from the Expo showcase.
- Core library package is `0.2.0-alpha.1`; source CSS and license notice are included in the tarball, with Tailwind v4 class scanning for both local source and compiled output.
- `NativeKitUIProvider` now unifies themes, Gluestack overlays, NativeKit toast feedback and NativeWind `vars()` semantic token synchronization; the showcase consumes it.
- Migrated native composite controls and reusable layout containers to Gluestack primitives. A new Foundation gallery shows direct public-package imports and interactive states.
- NativeWind 5.0.0-rc.1 is still prerelease and **not intended for production use** according to its official docs; the Expo SDK 58 combination remains unverified.
- **Remaining blockers:** stale SDK 57 pnpm lockfile; package build/types/tests and native exports not executed here; startup_failure with zero CI jobs; Android/iOS native and accessibility tests pending.

No assertion of a working APK/IPA, real-device screenshots or passing CI is made by this migration.

## Extension migration (2026-11-12)

- [x] All nine supporting packages updated to consume shared Gluestack-backed UI, or shared semantic theme tokens for specialized icons.
- [x] Workflows/files/tree: Gluestack Box and composable controls; tree multi-select uses Gluestack Checkbox.
- [x] Patterns/brand/charts: Gluestack Box around SVG and chart geometry, preserving visual rendering engines.
- [x] Motion/a11y: shared Gluestack containers, preserving Lottie and react-native-a11y.
- [x] Both Expo examples import shared CSS and use NativeKitUIProvider; native example now has Metro/PostCSS/type configuration.
- [x] All ten package manifests aligned to 0.2.0-alpha.1; core theme has extension utility safelist and guard.
- [x] NativeWind updated to the released 5.0.0-rc.1 / react-native-css 3.1.0-rc.1 exact pair.

**Not verified:** package installs, a fresh pnpm lockfile, all TypeScript builds/tests, tarball styling in an isolated consumer, Expo SDK 58 native compatibility, Android/iOS builds or device acceptance. Keep PR draft.

## State-aware icon navigation (2026-11-12)

- [x] `StateIcon` selects different Lucide glyphs, colors, strokes and optional fill for active vs inactive states.
- [x] `StateIconButton` is a controlled accessible Gluestack-backed 44-point toggle with state-dependent glyph and labels.
- [x] `Ionicon` supports outline/filled name pairs.
- [x] `Tabs` and `NavigationBar` accept `activeIcon` or an icon callback and derive active state from the selected tab.
- [x] Showcase phone bottom tabs and tablet sidebar use different glyphs per route; component gallery includes an interactive save toggle.
- [x] Pure resolver and source-contract tests added.

**Not yet run:** TypeScript/native builds, Expo rendering and accessibility tests. The draft PR remains unmerged.
