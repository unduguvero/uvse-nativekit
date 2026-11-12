# UVSE NativeKit — verification and release status

Updated 2026-11-12. **Not production certified. No green CI/device acceptance claims are made here.**

| Area | Current status | Release gate |
|---|---|---|
| Source repository port | Completed on feature branch (219 text files) | Review all generic exports and sample content |
| Package namespace and brand | `@uvse/*`; dedicated UVSE vector mark | Verify every packaged entrypoint and original icon assets |
| Expo SDK baseline | Manifests upgraded to SDK 58 / RN 0.88 / React 19.3 | Regenerate pnpm lockfile, `expo install --check` |
| Gluestack UI v5 | Upstream Button/Box/Card/Text/Provider copied into showcase with MIT notice | Verify dependencies, build, version compatibility and a11y |
| NativeWind v5 + Tailwind v4 | Expo Metro, PostCSS, CSS tokens and setup committed | Resolve preview package compatibility and regenerate lockfile |
| Reference design | Blue-gray canvas, topographic hero, subtle cards, grouped sidebar, phone bottom bar | Screenshot parity on phone and tablet |
| Expo showcase shell | New phone bottom tabs, tablet sidebar, responsive dashboards | TS typecheck, Android/iOS builds, rotation and screenshots |
| Main showcase sections | Overview, groups, people, wallets, inbox, library and appearance | Test navigation, focus, overflow, localization and font scaling |
| Existing components | Copied from source, types and public exports retained | Strict RN 0.88 migration and interaction tests |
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

| Reference typography | Expo Google Fonts + useFonts for IBM Plex Sans, Inter, Fira Code | Install, render and verify Android/iOS glyph metrics and legibility |
