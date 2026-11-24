# @uvse/nativekit — Enterprise React Native UI foundation

**Version 0.2.0-alpha.11 (local consumer integration in progress).**

The core package is now **Gluestack UI v5 source-first + NativeWind v5 RC1 +
Tailwind CSS v4**. This is a deliberate breaking migration: there are no
shipping UVSE clients that require compatibility with the previous inlined
React Native component implementations.

## What ships

- 38 accessible, composable Gluestack source families in `lib/ui/*`.
- Direct package exports: `@uvse/nativekit/ui/button`, `/ui/input`,
  `/ui/modal`, `/ui/tabs`, `/ui/checkbox` and other primitives.
- `NativeKitUIProvider`: Gluestack overlays, NativeKit notification feedback,
  semantic theme and palette-to-CSS token synchronization.
- `@uvse/nativekit/styles.css`: Tailwind v4 CSS-first tokens, class scanning
  for compiled tarball source, light/dark color roles.
- `@uvse/nativekit/styles.native.css`: excludes browser-only utility candidates
  from the React Native CSS compilation while retaining the shared tokens and
  native-safe utilities from `styles.css`.
- Existing composed controls rebuilt on Gluestack: Button, Card, NKText,
  Surface, TextField, PasswordField, TOTPInput, SwitchField, Avatar,
  StatusBadge, ProgressBar, responsive layout, people/navigation widgets,
  `ToggleGroup` and `ActionGroup`.
- Domain-neutral accessibility and workflow state helpers.

## Architecture and imports

- `src/ui/` contains the Gluestack primitive families.
- `src/components/<category>/` contains NativeKit compositions that may depend
  on primitives, but not the reverse.
- `src/theme/`, `src/providers/` and `src/utils/` own semantic theme contracts,
  runtime provider context and pure helpers.
- Component-specific hooks and prop types stay alongside their owner; no empty
  catch-all `hooks/`, `types/` or `forms/` directories are maintained.

Use public entrypoints only:

```tsx
import { NativeKitUIProvider } from "@uvse/nativekit/providers";
import { Button, ToggleGroup } from "@uvse/nativekit/components/buttons";
import { Button as PrimitiveButton, ButtonText } from "@uvse/nativekit/ui/button";
```

`ToggleGroup` is controlled selection. `ActionGroup` is a group of independent
commands. The Gluestack primitive `ButtonGroup` remains at
`@uvse/nativekit/ui/button`; the root convenience export calls it
`PrimitiveButtonGroup` to avoid confusing it with the renamed composition.

The complete source-derived primitive, composition and supporting-module
registry, including category subpaths and usage guidance, is maintained in the
[root component inventory](../../README.md#complete-source-component-inventory).
Do not maintain a second registry here. `pnpm verify:component-inventory`
checks that the canonical table matches source barrels, package export paths
and optional package manifests.

## Minimal consumer

```tsx
import "./global.css";
import { NativeKitUIProvider } from "@uvse/nativekit";
import { Button, ButtonText } from "@uvse/nativekit/ui/button";
export default function App() {
  return <NativeKitUIProvider mode="system">
    <Button><ButtonText>Continue</ButtonText></Button>
  </NativeKitUIProvider>;
}
```

```css
/* global.css */
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css";
@import "nativewind/theme";
@import "@uvse/nativekit/styles.css";
```

For Android/iOS, keep the shared stylesheet and add the native candidate
filter after the imports. Exclude the remaining `cursor-pointer` candidate in
the host stylesheet because Tailwind can generate it from a web-variant
source:

```css
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css";
@import "nativewind/theme";
@import "@uvse/nativekit/styles.css";
@import "@uvse/nativekit/styles.native.css";

@source not inline("cursor-pointer");
```

The host must install the exact NativeWind and React Native CSS RC pair,
Expo-compatible native packages, and the package's declared dependencies.
React / React Native remain peers. Do not import `src/` directly.

## Distribution and safety

Libraries are not yet published to a registry. Release only after full TypeScript,
Android/iOS builds, isolated packed consumer acceptance and dependency security
review. NativeWind v5 is currently a prerelease, not generally production-stable.

See `../../docs/architecture.md` for dependency direction and migration
history, and `../../docs/GLUESTACK-NATIVEWIND-V5.md` for styling integration.
Also see
`../../docs/consumer-integration.md`, and `../../STATUS.md`.

MIT-licensed Gluestack source attribution: `LICENSE.gluestack`.
All UVSE domain-specific permissions, approval decisions and financial
transactions belong in the host application and uvse-api, not this library.
