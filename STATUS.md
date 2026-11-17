# UVSE NativeKit — verification and release status

Updated 2026-11-17. **Not production certified. CI, iOS/tablet, accessibility, production signing and release acceptance remain open.**

## Current UVSE consumer checkpoint — 2026-11-17, alpha.6

- Client, Admin and `@undugu/mobile-runtime` consume the immutable `@uvse/nativekit@0.2.0-alpha.6` archive. SHA-256: `54f6ddd718d731bbdffc83e8a36d5e3452dc14170beacc4848e03e1d463c44a2`; the artifact and mobile vendor checksum manifests verify it.
- `corepack pnpm verify` and the packed Android Expo consumer smoke pass for alpha.6. App CSS warnings were traced and corrected: the onboarding variable `ordinal` was being scanned as a `font-variant-numeric` utility, and NativeKit `TokenScope` needed the `will-change-variable` guard to prevent React Native CSS className-variable remounts. Expo LogBox still emits third-party CSS warnings during Metro compilation; app `global.native.css` no longer emits the dropped-declaration or remount warning on the tested device run.
- Earlier alpha.6 Client and Admin arm64 debug APKs were installed on Samsung SM-A165F. Client SHA-256: `1ba815282b4f1d474a362d18ab8c448b0bb3187d69982331675a2175922e35e2`; Admin SHA-256: `84d9007570dd64e517dbb4f0e2b00a977869d5f378fe39bf516a6ed302fbb26c`. Client signed in with the seeded member fixture; Admin completed seeded password/TOTP/workspace selection. Client Home and Finance plus Admin workspace, Finance, Community, Settings and the Foundation Grow scope state rendered from Metro. No provider or finance mutation was submitted.
- The latest Expo-patch arm64 debug APKs were installed and reached Client/Admin Welcome after a cold launch. Client SHA-256: `801d007623051e1a01a01a890e22d3e4bbb64885954089c97e5fee3ee19a72bd`; Admin SHA-256: `79b59329f7fdb0cfbbc9daff1956d2ae0eee165aff37bf56b4dc6924ab7fe10a`. These binaries have not repeated the earlier auth or product-route checks. Expo `58.0.26`, dev client `58.0.21`, Router `58.0.32`; both app version checks pass.
- Sequential local Android release-variant builds passed for all four ABIs. Client SHA-256: `cbb8466f28ca8373fea77b3369fdbd6d32d4f86f74278de75eb2d0c785b7ebbf`; Admin SHA-256: `0d929034ebc9ae15acffa32aea30bd1ca7afb9a0d854b16cbd72d986da1a0131`. These artifacts were not installed or reviewed for production signing/distribution.
- The generated UVSE source inventory covers 58 Expo routes, 2 app modules and 16 shared-runtime modules with zero legacy UI-kit/design-token imports or dependencies. Product routes use public NativeKit exports; mobile runtime and FastAPI retain business and authorization ownership.
- Earlier product-route evidence verifies one Samsung phone in system dark mode. Latest SDK-patch Welcome captures are light visual renders, but app appearance preference was not inspected while system night mode was on. Latest-binary auth/product routes, TalkBack/dynamic type, tablet, iOS, release signing/distribution and CI remain open. NativeWind v5 / `react-native-css` are prerelease dependencies. UVSE production readiness remains **NO-GO**.

### Expo SDK 58 patch follow-up

Warm Metro first resolved Expo Router `58.0.31` for the updated Admin debug
binary and displayed a `RangeError` with repeated `get NativeModules` frames.
Restarting Metro with `--clear` resolved `58.0.32`; Admin Welcome rendered and
the error did not recur in final logs. Client also reached Welcome after a
cold relaunch. A stale Metro cache/version mismatch is the likely cause, not
a confirmed root cause. Earlier route screenshots and authentication checks
belong to the prior alpha.6 APK set. The updated screenshots, logcat and
hashes are recorded in the shared evidence manifest.

The current screenshot hashes and evidence boundary are recorded in
`../_local/evidence/screenshots/mobile/2026-11-17-nativekit-full-ui/manifest.json`.

## Historical UVSE consumer verification — alpha.2 checkpoint

## 2026-11-17 UVSE mobile consumer verification

- Core package `@uvse/nativekit@0.2.0-alpha.2` was built, verified and packed locally. SHA-256: `b5c7bdc25ef960c2cbdb4643020280bf7855c3ba8ddeb80ccd1367f68627b12c`.
- `corepack pnpm verify`, `corepack pnpm pack:local`, `(cd artifacts && sha256sum -c SHA256SUMS)` and `corepack pnpm smoke:packed:android` passed. The smoke verifies the packed export in an Android Expo consumer; it is not a physical-device pass.
- The UVSE Client and Admin apps consume the same immutable archive through their app/runtime manifests and lockfile. Client Welcome and Login rendered on Samsung SM-A165F in light mode from a fresh arm64 debug APK. Admin was built and installed, but ADB disconnected before launch; its font and icon runtime acceptance remains open.
- IBM Plex Sans, Inter and Fira Code defaults now map semantic text variants to matching static weights. The public `WelcomeScreen` title is exposed as an accessibility header.
- Client Metro still reports dropped native CSS declarations and className-variable remount warnings. Source attribution and correction are open; no warning was suppressed. See the mobile consumer's `docs/nativekit-migration/ROOT_CAUSE.md`.

This historical checkpoint verified package and one Client consumer surface only. It did not certify all NativeKit components, Admin runtime, iOS/tablet, accessibility or production use of the NativeWind v5 prerelease.

| Area | Historical checkpoint status | Release gate |
| --- | --- | --- |
| Source repository port | Completed on feature branch (219 text files) | Review all generic exports and sample content |
| Package namespace and brand | `@uvse/*`; dedicated UVSE vector mark | Verify every packaged entrypoint and original icon assets |
| Expo SDK baseline | Manifests and lockfile target SDK 58 / RN 0.88 / React 19.3; `expo install --check` passes | Confirm clean frozen install in CI |
| Gluestack UI v5 | 38 source-first families now owned by @uvse/nativekit, reused by showcase; core v0.2.0-alpha.2 | Verify dependencies, build, version compatibility and a11y |
| NativeWind v5 RC1 + Tailwind v4 | Exact RC1/react-native-css RC1 pair, shared stylesheet, runtime token bridge, Metro and PostCSS manifests committed | Complete iOS/tablet validation; NativeWind v5 remains prerelease |
| Reference design | Blue-gray canvas, topographic hero, subtle cards, grouped sidebar, phone bottom bar | Screenshot parity on phone and tablet |
| Reference typography | Expo Google Fonts for IBM Plex Sans, Inter, Fira Code | Render and verify native glyphs and accessibility |
| Expo showcase shell | New phone bottom tabs, tablet sidebar, responsive dashboards; release APK launched on Samsung SM-A165F | Landscape/tablet, iOS, rotation and accessibility acceptance |
| Main showcase sections | Overview, groups, people, wallets, inbox, library and appearance | Test navigation, focus, overflow, localization and font scaling |
| Existing components | Core Button/Card/TextField/Switch/Avatar/Progress/StatusBadge, layouts and widgets now use Gluestack; remaining custom workflows extend these | Compile, interact and test on real devices |
| Native optional adapters | Preserved by source port | Dev-client Android and iOS acceptance |
| Generated launcher assets | Node zlib script added; no signing material copied | Run `pnpm icons:generate`; inspect 3 PNGs on device |
| Package distribution | Fresh local tarball and SHA256 checks pass; packed Android consumer smoke passes; core SHA is recorded above | Native development builds, device interaction and release review |
| Financial operations | Mock presentation only | UVSE API integration belongs to separate application, not this kit |
| CI | Workflow updated, not yet verified | Jobs actually start and all required checks pass |
| Security and accessibility | Guidelines supplied; implementation partially inherited | Manual WCAG review, no secret logging, dependency audit |
| Visual QA | Not run on physical tablet/iPhone | Snapshot gallery and real devices, light/dark, 200% font |

## 2026-11-13 cross-kit parity synchronization

Ported the post-migration styling and navigation fixes from
`miannilisso/mianni-nativekit` main (`f997de2`) onto the
`sync/mianni-parity-20261113` branch.

- Palette 1–8 now set all semantic canvas/surface/raised/inset, text,
  primary/secondary, border/focus, skeleton and overlay roles in light/dark,
  with unchanged status semantics. The palette picker no longer affects only
  accents, including in analytics, hero, group composer and onboarding.
- The final user-approved phone dock has equal-sized icons and touch targets,
  a rounded background covering **icon and label**, no raised center action,
  and reactive active colors. The navigation icon test uses the visible
  `NKText` label, not the earlier accessibility prop.
- Both Expo examples separate native `global.native.css` (no browser
  Preflight reset) from web `global.css`, while preserving Tailwind theme,
  NativeWind, Gluestack and palette variables.
- Repaired hero SVG gradient percentage values, followed dynamic token
  colors in chart defaults, and added status-bar mode contrast.
- Preserved UVSE's CBO/group sample data, original Undugu Vero identity and
  visual assets. No Mianni brand data is transferred to the UVSE kit.
- Updated source assertions, generated component registry API and visual QA.

**Verification status:** Changes are committed on a synchronization branch
but no fresh `pnpm verify`, Expo typecheck, packed consumer test or Android
device recheck has yet been performed on this new UVSE head. Earlier UVSE and
Mianni acceptance results describe their earlier commits; they are not proof
for this synchronization branch. CI, iOS, tablet and accessibility are still
release gates.

```bash
corepack pnpm install --frozen-lockfile
corepack pnpm verify
corepack pnpm --filter @uvse/nativekit-showcase typecheck
corepack pnpm --filter @uvse/nativekit-showcase exec expo install --check
corepack pnpm --filter @uvse/nativekit-showcase exec expo start --clear
```

## 2026-11-13 UVSE brand palette as the default

- Copied all 24 primitive colors from `uvse-design-tokens` commit `34bc989`
  into `src/theme/uvse-brand.ts` (no cross-repository package dependency).
- Introduced named `uvse` and `classic-blue` palette choices. UVSE is the
  provider and showcase default; `default` aliases UVSE for compatibility.
- Preserved the exact former blue showroom colors as Classic Blue and kept all
  eight numbered palettes unchanged.
- Default light/dark CSS fallback is UVSE green/cream/gold; NativeWind `vars()`
  still handles runtime palette changes, and typography stays IBM Plex Sans,
  Inter and Fira Code.
- Static source and contrast regression checks are updated. **Fresh local
  `pnpm verify`, Expo bundling and Samsung visual QA remain to be run against
  this change**. Earlier passing runs were for prior commits.

## UVSE Refined contrast refresh — 2026-11-13

- Responding to the Samsung contrast screenshots and green/white/gold UI references,
  revised the default UVSE light/dark semantic mappings to mint canvas, white
  cards, deep forest/green elevated layers, and a dedicated gold accent pair.
- Preserved all 24 UVSE source brand swatches, Classic Blue and Palette 1–8.
- NativeWind CSS fallbacks, selected nav contrast, wallet action highlight,
  analytics chart colors, generated launcher icons and logo stroke contrast
  now follow the refreshed roles.
- Contrast regression contracts cover body/muted text and action ink at >=4.5:1
  and strong input boundaries at >=3:1 against their intended surfaces.
- **Not yet device-validated:** full `pnpm verify`, Expo builds, and fresh
  Samsung screenshots are release acceptance gates. See
  [UVSE Refined spec](docs/UVSE-REFINED-PALETTE.md).

## Known blockers

1. **Frozen installation/CI:** the SDK 58 pnpm lockfile was regenerated and `expo install --check` passed; verify a clean frozen install and scheduled CI jobs.
2. **Post-refactor consumer verification:** all ten package builds, typechecks and tests pass; packed Android/iOS exports and a fresh Samsung phone APK smoke pass. Optional native integrations still need development-build acceptance.
3. **SDK-aligned third-party native dependencies:** validate optional Lottie, accessibility and Ionicons in clean native development builds, not only Expo Go or JS exports.
4. **CI startup:** GitHub Actions on the original repo had a startup failure. Confirm this repo can actually schedule jobs; zero jobs is not a passing test.
5. **Device QA:** current-refactor APK and phone screenshots are verified on Samsung SM-A165F; landscape/tablet, keyboard, reduced motion, dynamic text, VoiceOver/TalkBack, Android back handling and navigation accessibility remain.
6. **Package security:** dependency and license review, SBOM, signed release artifacts, private registry setup or verified tarballs.

This status is intentionally conservative. The Samsung phone smoke does not establish tablet/iOS, accessibility or production acceptance.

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
- **At the original overhaul checkpoint:** the SDK 57 lockfile, package verification, native exports and device acceptance were still outstanding. Later verification is recorded below; CI, iOS/tablet and accessibility acceptance remain open.

At that checkpoint, no assertion of a working APK/IPA, real-device screenshots or passing CI was made.

## Extension migration (2026-11-12)

- [x] All nine supporting packages updated to consume shared Gluestack-backed UI, or shared semantic theme tokens for specialized icons.
- [x] Workflows/files/tree: Gluestack Box and composable controls; tree multi-select uses Gluestack Checkbox.
- [x] Patterns/brand/charts: Gluestack Box around SVG and chart geometry, preserving visual rendering engines.
- [x] Motion/a11y: shared Gluestack containers, preserving Lottie and react-native-a11y.
- [x] Both Expo examples import shared CSS and use NativeKitUIProvider; native example now has Metro/PostCSS/type configuration.
- [x] All ten package manifests aligned to 0.2.0-alpha.1; core theme has extension utility safelist and guard.
- [x] NativeWind updated to the released 5.0.0-rc.1 / react-native-css 3.1.0-rc.1 exact pair.

**At this migration checkpoint:** package installs, a fresh pnpm lockfile, TypeScript builds/tests, packed-consumer styling, native builds and device acceptance were still unverified. Later validation is recorded below; keep PR draft pending CI and broader device acceptance.

## State-aware icon navigation (2026-11-12)

- [x] `StateIcon` selects different Lucide glyphs, colors, strokes and optional fill for active vs inactive states.
- [x] `StateIconButton` is a controlled accessible Gluestack-backed 44-point toggle with state-dependent glyph and labels.
- [x] `Ionicon` supports outline/filled name pairs.
- [x] `Tabs` and `NavigationBar` accept `activeIcon` or an icon callback and derive active state from the selected tab.
- [x] Showcase phone bottom tabs and tablet sidebar use different glyphs per route; component gallery includes an interactive save toggle.
- [x] Pure resolver and source-contract tests added.

**At this feature checkpoint:** TypeScript/native builds and Expo rendering were still outstanding. Builds and Samsung phone rendering were subsequently verified; accessibility and broader platform acceptance remain pending. The draft PR remains unmerged.

## Responsibility-based core architecture refactor

- [x] Moved NativeKit modules into `components/`, `theme/`, `providers/` and `utils/`; Gluestack primitives remain exclusively in `ui/`.
- [x] Added category barrels and package subpaths for compositions, providers and utilities; the root `theme.ts` compatibility entry remains token-focused.
- [x] Clarified `ToggleGroup` (controlled selection), `ActionGroup` (independent commands) and the Gluestack primitive `ButtonGroup` (`PrimitiveButtonGroup` from the root barrel).
- [x] Added a source-derived README registry for 38 primitive families, 121 composed exports, supporting symbols/modules and optional package references.
- [x] Added `pnpm verify:component-inventory` and a regression test; documented the migration map and import rules.
- [x] Current core typecheck, declaration build and 31 core tests passed; showcase source contract, showcase typecheck and deprecation guard passed during this refactor.

**Android phone verification:** `expo run:android --variant release --no-bundler --no-install` built and installed the current APK (94,829,660 bytes; SHA256 `a58b479452ea734f2373c7ba43e603b3f55fa276c278a67a0d0013792b35c4db`). The app launched and remained foreground on Samsung SM-A165F (Android 16); home and component-library screenshots are in `docs/evidence/`. The APK is locally signed for device testing, not distribution. No tablet/iOS/accessibility acceptance is claimed. NativeWind v5 remains prerelease.

**TypeScript timing (warm incremental run; no comparable pre-refactor timing was recorded):** typecheck wall 1.24 s, TypeScript total 0.92 s, 169,560 KB; declaration build wall 1.08 s, TypeScript total 0.80 s, 131,563 KB. This is a post-refactor observation, not evidence of a performance improvement.

## 2026-11-13 reference-led visual refinement (new changes awaiting verification)

- [x] Introduced a prominent-center `NavigationBar` dock for the showcase phone shell, and a `Tabs` capsule variant; demo center action navigates to Wallets.
- [x] Added a showcase-only wallet balance design with controlled show/hide, Deposit, Send, Withdraw buttons, inflow/outflow and KES numeric presentation. Mock callbacks do not send funds.
- [x] Added a showcase-only colorful two-step group composer with editable group name, searched member rows, selection indicators and removable avatar chips. No organization or invitation is created.
- [x] Added a showcase-only green welcome screen and three-step pastel onboarding with back/next/skip/progress; the wallet artwork is an original vector **placeholder**, not the requested finished 3D illustration.
- [x] Added a showcase-only community analytics card using capsule tabs, ring, legend, KPI insight and responsive bar chart; its figures are intentionally synthetic. Tabs now switch between four distinct mock datasets; real period controls and data states still needed.
- [x] Changed the core-charts gradient host to a measured native View/SVG overlay to address clipped text, and measured chart widths in the showcase.
- [x] Assigned `Inter_600SemiBold` to label typography and used Fira Code for additional numerical totals. Screenshots suggest a customized **Android system font** may also be affecting fallback glyphs (status bar text is handwritten).

**Crucial:** These edits were committed after the last locally verified release APK. They have **not** yet passed a fresh TypeScript build, full `pnpm verify`, packed consumer validation, or Samsung UI review. Treat visual and typing outcomes as unverified; PR #1 remains Draft. Required: new device captures in both modes, Android large-font/rotation testing, iOS/tablet testing, a11y contrast/touch-target checks and actual working CI (GitHub Actions still returns `startup_failure`). See `docs/VISUAL-QA-20261113.md`.
