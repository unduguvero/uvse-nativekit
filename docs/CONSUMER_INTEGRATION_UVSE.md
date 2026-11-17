# UVSE Client/Admin consumer integration

**State:** Local integration in progress. This document describes the consumer
contract and does not certify either app for release.

## Immutable package

Client and Admin consume the same local `@uvse/nativekit` 0.2.0-alpha.2
archive. Build it with `corepack pnpm verify` and `corepack pnpm pack:local`,
verify `artifacts/SHA256SUMS`, then run
`uvse-mobile/scripts/sync-nativekit.sh`. The sync script reads the core version
from its manifest, verifies the hash, preserves older archive checksums and
refuses to replace an existing immutable version with different bytes.
`uvse-mobile/pnpm-lock.yaml` and the app/runtime manifests are part of the
consumer change.

The UVSE consumer archive verified on 2026-11-17 has SHA-256
`b5c7bdc25ef960c2cbdb4643020280bf7855c3ba8ddeb80ccd1367f68627b12c`.
`pnpm verify`, packed Android smoke and artifact checksum verification passed.
The physical Client APK rendered Welcome/Login in light mode. Admin was built
and installed but could not be launched after its ADB transport disconnected;
see the mobile QA evidence for exact device/build hashes and remaining runtime
warnings.

## Ownership and provider

The app root owns one `MobileNativeKitProvider`, nested under the local
appearance provider. It maps stored light/dark/system preference to the
NativeKit mode and the UVSE semantic palette. NativeKit owns reusable visual
components, theme tokens and generic accessibility. Mobile runtime owns routes,
API clients, audience checks, authorization-derived state, and business actions.
No API, member, admin, finance, consent or audit policy belongs in NativeKit.

Import from package exports such as:

```tsx
import { Button } from "@uvse/nativekit/components/buttons";
import { InlineAlert } from "@uvse/nativekit/components/feedback";
import { TextField } from "@uvse/nativekit/components/inputs";
import { Card, NKText, WelcomeScreen } from "@uvse/nativekit/components/layouts";
```

Never import repository `src/` or artifact `lib/` paths. CSS remains platform
specific: `global.native.css` does not import browser preflight, and
`global.css` includes the web reset. Both load the packed NativeKit stylesheet.
Legacy style sources stay only while source inventory still has consumers.

## Typography and app assets

The host apps install static IBM Plex Sans, Inter and Fira Code files through
the Expo Google Fonts packages. Expo's `expo-font` config plugin embeds the
approved weights into the native binaries. Client/Admin config and the public
package versions are checked by
`uvse-mobile/scripts/tests/nativekit-entry-boundary.test.mjs`. The app root
loads font assets for web; NativeKit uses the native family names installed by
the config plugin. NativeKit itself does not contain brand-specific font or
launcher binaries.

NativeKit's theme defaults map heading/display to IBM Plex Sans, body/label to
Inter, and mono/numeric to Fira Code. The runtime selects the equivalent static
font asset aliases in web builds, where each downloaded font file has its own
registered family name. Client/Admin continue to own app icons and UVSE logo
assets. These font changes require fresh native builds and installs.

## Current migrated surface

The current migration branch moves both Welcome routes, the shared returning
Login presentation and optional private KYC presentation to public NativeKit
components. The underlying API login, TOTP challenge, audience validation,
legal acceptance, workspace selection, private document upload and session
persistence remain in mobile runtime. All other route and shared runtime
consumers are inventoried in
`uvse-mobile/docs/nativekit-migration/IMPORT_REMOVAL_REGISTER.md`; an import
inventory is not behavioral or device acceptance.

## Consumer verification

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
scripts/android-build-sequential.sh all
```

The packed Expo smoke is not a native binary. Android evidence requires fresh
Client and Admin builds, installation, launch, logcat inspection, route/theme
screenshots and a manifest with APK/screenshot hashes. iOS/tablet and
TalkBack/dynamic-font review remain separate gates. Native CSS warnings must be
investigated at source; do not suppress them or count the release gate as
complete from a Metro bundle.
