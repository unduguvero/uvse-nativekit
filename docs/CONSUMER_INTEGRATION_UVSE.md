# UVSE Client/Admin consumer integration

**Updated:** 19 November 2026. Both app source trees have completed the NativeKit presentation cutover. Alpha.8 Light/Dark route smoke is recorded on one Samsung phone; broader device/accessibility acceptance and UVSE production readiness remain open.

## Immutable package

Client, Admin and `@undugu/mobile-runtime` consume the same local `@uvse/nativekit@0.2.0-alpha.8` archive from `uvse-mobile/vendor/uvse-nativekit-0.2.0-alpha.8.tgz`. SHA-256: `b0cbde0304efe43a5fb389548cda077755b41eb485d575a9844a51852a61e5b8`. The NativeKit artifact checksum and mobile vendor checksum both verify. The app/runtime manifests and mobile lockfile pin this immutable archive; do not replace its bytes in place.

NativeKit verification and packed Android consumer smoke pass. The packed smoke is an Expo bundle/export check, not an installed native app check. On-device Client and Admin checks found no app-native CSS dropped-declaration or className-variable remount warnings. Expo LogBox styles still report unsupported third-party declarations during Metro compilation; those dependency messages are not evidence about the app CSS.

## Featured navigation follow-up — 19 November 2026

NativeKit `NavigationBar` accepts `featuredTone="primary" | "accent"`. Client
Grow uses the accent circle and readable foreground label in both themes;
Admin Action remains primary. Route selection and accessible selected state
remain host-controlled. On Samsung SM-A165F, alpha.8 JavaScript served by
Metro was checked across Client Home, Finance, Grow, Community and Settings,
and Admin Home, Finance, Community, Settings, Action menu and Grow
Programs/Participation/Escrow, in Light and Dark. The shared workspace,
notification and profile header appears on each product route.

The evidence manifest at
`../../_local/device-qa/2026-11-19-featured-navigation/manifest.json` records
29 screenshot hashes, the HTML reference integrity result, device details,
NativeKit archive hash and development-client APK hashes. The APKs are shells;
Metro served the JavaScript and they are not production bundles. Client
Deposit/Send/Withdraw initial sheets were opened and canceled; no financial,
provider, approval or release write was submitted. On-device onboarding,
recovery, TalkBack, dynamic type, tablet/iOS and production signing remain
open. Production remains **NO-GO**.

## Ownership and provider

Each app root owns one `MobileNativeKitProvider`, nested under the local appearance provider. It maps stored light/dark/system preference to NativeKit mode and the UVSE semantic palette. NativeKit owns reusable visual components, theme tokens and generic accessibility. Mobile runtime owns routes, API clients, audience checks, authorization-derived state and business actions. FastAPI remains authoritative for identity, consent, scope, money movement, audit and persistence.

Import from package exports such as:

```tsx
import { Button } from "@uvse/nativekit/components/buttons";
import { InlineAlert } from "@uvse/nativekit/components/feedback";
import { TextField } from "@uvse/nativekit/components/inputs";
import { Card, NKText } from "@uvse/nativekit/components/layouts";
```

Never import repository `src/` or artifact `lib/` paths. The generated mobile inventory currently covers 58 Expo routes, 2 app modules and 16 shared-runtime modules, with no legacy UI-kit or design-token visual imports/dependencies. It records four app-root NativeKit-only routes and 54 route hosts without direct visual imports; shared runtime composes the screen UI. This is source inventory evidence, not behavioral or device acceptance.

CSS stays platform-specific: `global.native.css` has no browser preflight, and `global.css` includes the web reset. Both load the packed NativeKit stylesheet. The onboarding identifier that produced an unsupported `font-variant-numeric` candidate was renamed to `stepNumber`; NativeKit's `TokenScope` now uses the valid `will-change-variable` guard. No app CSS warning was suppressed.

## Typography and app assets

The host apps install static IBM Plex Sans, Inter and Fira Code files through Expo Google Fonts packages; the Expo font config plugin embeds approved weights in native binaries. Client/Admin config and public package versions are checked by `uvse-mobile/scripts/tests/nativekit-entry-boundary.test.mjs`. The app root loads font assets for web, while NativeKit uses native family names installed by the config plugin. NativeKit does not contain brand-specific font or launcher binaries.

NativeKit semantic text maps heading/display to IBM Plex Sans, body/label to Inter, and mono/numeric to Fira Code. The runtime selects equivalent static font aliases in web builds. Client/Admin own app icons and UVSE logo assets. The earlier alpha.6 debug run rendered Admin welcome, login, workspace and icon controls without the historical `AssetRegistry.getAssetByID` error. The latest Expo-patch Admin binary reached Welcome after a cold Metro restart; final logs contain no matching asset error, but login/workspace routes have not been repeated on that binary. The device run did not independently measure the chosen font family or accessibility fallback; those remain open.

## Migrated surface and product limitations

The source migration covers both app route families and shared mobile-runtime screens. Client retains Home → Finance → Grow → Community → Settings navigation with a featured Grow destination and capability-aware Grow actions. Admin screens retain server-derived organization scope and capability checks. Current screens include NativeKit unavailable states where workflows are not implemented; these states do not authorize or simulate business actions.

Existing API login, TOTP challenge, audience validation, consent, workspace selection, private document upload, session persistence, financial commands, organization authorization and audit behavior remain in mobile runtime/FastAPI. Client Home/Finance and Admin workspace/Finance/Community/Settings were read from the local synthetic E2E fixture; no finance or provider mutation was submitted. Foundation Admin Grow now shows an explicit unsupported-scope state without calling Branch/CBO/Group-only contribution endpoints. Refer to `uvse-mobile/docs/nativekit-migration/MIGRATION_STATUS.md` for route evidence and limits.

## Earlier consumer verification evidence — 18 November 2026

Mobile source checks pass on the current working tree: frozen install, contracts, lint, typecheck, tests and both Expo web exports. The latest Expo-patch Client/Admin arm64 debug APKs were installed on Samsung SM-A165F and reached Welcome. Client SHA-256: `801d007623051e1a01a01a890e22d3e4bbb64885954089c97e5fee3ee19a72bd`; Admin SHA-256: `79b59329f7fdb0cfbbc9daff1956d2ae0eee165aff37bf56b4dc6924ab7fe10a`. The earlier alpha.6 APKs completed the seeded member and staff authentication and selected route checks. The SDK-patch APKs have not repeated those journeys. Local release-variant APK builds also passed for `armeabi-v7a`, `arm64-v8a`, `x86` and `x86_64`: Client SHA-256 `cbb8466f28ca8373fea77b3369fdbd6d32d4f86f74278de75eb2d0c785b7ebbf`; Admin SHA-256 `0d929034ebc9ae15acffa32aea30bd1ca7afb9a0d854b16cbd72d986da1a0131`. Those release APKs were not installed or production-signing reviewed. Screenshot hashes and device/API evidence boundaries are in `../../_local/evidence/screenshots/mobile/2026-11-17-nativekit-full-ui/manifest.json`. Light product routes, TalkBack, dynamic type, tablet, iOS and production signing/distribution remain unverified.

The Expo-patch Admin first displayed a `get NativeModules` stack overflow while warm Metro served Expo Router `58.0.31`. Restarting Metro with `--clear` served `58.0.32` and Admin Welcome rendered; the error did not recur. This suggests a stale cache/version mismatch, but does not confirm the root cause. The latest Welcome captures are light visual surfaces; the app preference was not inspected while system night mode was enabled.

The reusable local API E2E fixture verified password/TOTP, workspace, refresh, inbox and scoped reads for eight synthetic accounts. It is not pytest persistence coverage and it did not exercise finance/provider operations. UVSE production readiness remains **NO-GO**; see `uvse-api/docs/implementation/uvse-production-go-no-go.md`.

## Reproduction commands

From `uvse-nativekit`:

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm verify
corepack pnpm pack:local
(cd artifacts && sha256sum -c SHA256SUMS)
corepack pnpm smoke:packed:android
```

From `uvse-mobile`:

```sh
corepack pnpm install --frozen-lockfile
(cd vendor && sha256sum -c SHA256SUMS)
corepack pnpm contracts:check
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
scripts/android-build-sequential.sh all --debug-arm64
```

An Android build or packed Expo smoke is not device acceptance. The current debug evidence does not verify release signing/distribution. iOS/tablet, TalkBack, dynamic-font and reduced-motion checks are separate.
