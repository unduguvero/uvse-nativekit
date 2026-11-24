# UVSE NativeKit — Gluestack UI v5 / NativeWind v5 / Tailwind CSS v4

Updated 2026-11-12. **Architecture implemented in source; production acceptance remains pending.**

## Decision

No UVSE mobile application consumes this kit yet. The migration is allowed to be
breaking: the reusable component layer has been rebuilt around gluestack-ui v5's
copy-and-own primitives rather than maintaining a second foundational UI system.

| Concern | Implementation |
|---|---|
| Accessible, stateful UI primitives | Gluestack v5 source under `packages/nativekit/src/ui/*` |
| Classes/variants | NativeWind 5.0.0-rc.1 (prerelease) |
| Design tokens | Tailwind CSS v4, `packages/nativekit/styles.css` |
| Underlying native style runtime | `react-native-css@3.1.0-rc.1`, exact RC pair |
| React/RN platform | Expo SDK 58, React Native 0.88, React 19.3 (unverified) |
| Provider and theme | `NativeKitUIProvider` synchronizes semantic tokens, overlays, feedback |
| Specialized use cases | Existing workflows, charts, data, file and pattern modules |
| Consumer verification | Actual `.tgz` install in isolated Expo app; no source-only shortcuts |

**NativeWind v5 is a prerelease as of 2026-11-12.** The official NativeWind
v5 RC1 documentation warns that it is not intended for production use and
lists Expo SDK 57 as its tested target. Do not claim the full stack is
production-approved for Expo 58 without real native and regression testing.

## Core package API

```tsx
// App entry or Expo Router app/_layout.tsx
import "./global.css";
import { NativeKitUIProvider, BrandProvider } from "@uvse/nativekit";
import { Button, ButtonText } from "@uvse/nativekit/ui/button";
import { Input, InputField } from "@uvse/nativekit/ui/input";
import { Card } from "@uvse/nativekit/ui/card";

export default function Root() {
  return <NativeKitUIProvider mode="system" palette="default">
    <Card className="bg-card border-border rounded-2xl p-4">
      <Input><InputField placeholder="Community name" /></Input>
      <Button><ButtonText>Continue</ButtonText></Button>
    </Card>
  </NativeKitUIProvider>;
}
```

`@uvse/nativekit` also exports `UI` for a namespaced component collection, and
`@uvse/nativekit/ui/<component>` deep subpaths for tree-shakeable imports.

`NativeKitUIProvider` includes the original NativeKit semantic theme, Gluestack
overlay/toast providers and the NativeKit feedback context. It propagates color
palettes into NativeWind CSS variables using `vars()`. The host is still
responsible for a top-level SafeAreaProvider if using safe-area-aware components.

## Expo host stylesheet

On web, the consumer owns `global.css`; Android/iOS should load a separate
`global.native.css` without Tailwind's browser-only Preflight reset.
Do **not** copy Tailwind tokens into every
app or use a Tailwind v3 configuration.

```css
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css";
@import "nativewind/theme";
@import "@uvse/nativekit/styles.css";
```

The package stylesheet contains design tokens and explicit `@source` directives
for `src` workspace development **and** `lib` output in installed tarballs,
so classes inside compiled component packages are discoverable.

The core package declares `styles.css` as a side-effectful asset. Do not
remove this from `files` or set `sideEffects: false` globally.

### Platform-specific Expo style entrypoints

Both Expo examples now use `App.tsx` for Android/iOS and `App.web.tsx` for web.
The native entrypoint imports `global.native.css` and intentionally omits
`tailwindcss/preflight.css`; the web entry retains that reset in `global.css`.
Both retain Tailwind theme/utilities, `nativewind/theme` and
`@uvse/nativekit/styles.css`, so live palette variables remain active.

React Native cannot implement web-only Preflight declarations such as
`cursor`, `appearance`, `grid-template-columns` or `border-collapse`.
Do not silence `react-native-css` warnings wholesale; investigate remaining
unsupported utilities instead. The hero SVG gradient also uses valid
percentage offsets and coordinates.



## Required host setup

```bash
# Use Node 24.22.3 from .nvmrc and pnpm 12.21.0 from package.json.
fnm use "$(cat .nvmrc)"
corepack pnpm install --frozen-lockfile
corepack pnpm --filter @uvse/nativekit-showcase exec expo install --check
corepack pnpm --filter @uvse/nativekit-native-integrations exec expo install --check
corepack pnpm verify:showcase-source
corepack pnpm verify
corepack pnpm pack:local
corepack pnpm smoke:packed:android
corepack pnpm smoke:packed:ios
```

After Expo fixes, regenerate and commit `pnpm-lock.yaml`. Only then should CI
use `pnpm install --frozen-lockfile`. Do not bypass dependency drift.

### Expo Metro

```js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");
module.exports = withNativewind(getDefaultConfig(__dirname));
```

Tailwind v4 uses PostCSS: `@tailwindcss/postcss` in
`postcss.config.js`. Keep `lightningcss@1.30.1` pinned via package manager
overrides. Do **not** use `nativewind/babel`, `jsxImportSource: nativewind`,
`nativewind/preset`, or `tailwind.config.js` from NativeWind v4.

## Component-family inventory

The canonical, source-derived table of all 38 UI primitive families, their
compound exports, variant axes, state contracts, compositions and package
subpaths lives in the root [component inventory](../README.md#complete-source-component-inventory).
That README also lists every composed export and supporting module. Run
`pnpm verify:component-inventory` after changing public exports.

The source organization separates Gluestack primitives in `src/ui/` from
NativeKit compositions in `src/components/<category>/`; see
[architecture and migration record](architecture.md#core-source-layers-and-public-entrypoints).
Compositions may depend on primitives, not vice versa. `ToggleGroup` models
controlled selection, `ActionGroup` models independent commands, and the
Gluestack primitive `ButtonGroup` remains at `@uvse/nativekit/ui/button` (root
alias `PrimitiveButtonGroup`).

New applications can use the composed `Button`, `TextField`, `Surface`,
`Card`, `NavigationBar`, responsive layouts, feedback and people components,
or use the lower-level Gluestack family when they need custom composition.
Prefer the composition when it already expresses the needed interaction.

The core CSS theme follows the uploaded HTML reference: navy typography,
blue accent, a cool pale background, subtle white raised cards and a separate
green status token. The user-supplied reference HTML is not bundled.

## Quality gates

1. Full pnpm lockfile regeneration and `expo install --check`.
2. `pnpm verify`, strict TypeScript across all packages, Expo app typechecks.
3. Clean tarball creation, SHA256, and truly isolated Expo consumer exports.
4. Android and iOS native builds (JS export alone is not enough).
5. UI snapshots: Android phone, 820+ tablet, rotation, 200% font scale.
6. TalkBack/VoiceOver; keyboard focus, modal traps, reduced-motion checks.
7. Runtime checks: theme switching, drag/scroll, toasts, sheets, async states.
8. Dependency advisories, legal notices and supply-chain review.
9. CI must schedule real jobs and pass—startup_failure with zero jobs is **not**
   a successful test.

The kit intentionally contains no UVSE permissions, wallet money movement,
MPesa API calls, backend policies or sample secrets. Real operations require
uvse-api authorization, auditing and server-confirmed states.

## Greenfield extension migration

The nine supporting packages now consume the shared Gluestack source-first component core instead of each needing independent Tailwind builds. They may use Gluestack Box, shared button/card/progress fields, or direct Checkbox where useful. SVG, icon, Lottie and native focus renderers remain specialized. The core stylesheet has `@source inline()` declarations for extension class names, verified by `pnpm verify:extension-style`, so pnpm-isolated packed consumers need only import the core stylesheet. NativeWind 5.0.0-rc.1 pairs with react-native-css 3.1.0-rc.1; its official tested Expo target is 57 and this repo's Expo 58 remains unverified.
