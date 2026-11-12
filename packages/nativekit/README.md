# @uvse/nativekit — Enterprise React Native UI foundation

**Version 0.2.0-alpha.1 (source migration, not yet verified).**

The core package is now **Gluestack UI v5 source-first + NativeWind v5 RC0 +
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
- Existing composed controls rebuilt on Gluestack: Button, Card, NKText,
  Surface, TextField, SwitchField, Avatar, StatusBadge, ProgressBar, responsive
  layout, people/navigation widgets.
- Domain-neutral accessibility and workflow state helpers.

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

The host must install the exact NativeWind and React Native CSS RC pair,
Expo-compatible native packages, and the package's declared dependencies.
React / React Native remain peers. Do not import `src/` directly.

## Distribution and safety

Libraries are not yet published to a registry. Release only after full TypeScript,
Android/iOS builds, isolated packed consumer acceptance and dependency security
review. NativeWind v5 is currently a prerelease, not generally production-stable.

See `../../docs/GLUESTACK-NATIVEWIND-V5.md`,
`../../docs/consumer-integration.md`, and `../../STATUS.md`.

MIT-licensed Gluestack source attribution: `LICENSE.gluestack`.
All UVSE domain-specific permissions, approval decisions and financial
transactions belong in the host application and uvse-api, not this library.
