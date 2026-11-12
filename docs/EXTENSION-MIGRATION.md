# Shared UI architecture: nine UVSE NativeKit extension packages

All ten packages share one Gluestack v5 source-first foundation in `@uvse/nativekit`.
No extension must install its own Tailwind compiler or copy Gluestack source.

| Package | Gluestack usage | Specialized renderer |
|---|---|---|
| nativekit-workflows | Box, Gluestack-backed Button, Card and Progress | Wizard state machines and approval presentation |
| nativekit-files | Box, Gluestack-backed file cards, actions and progress | Upload/download queue and file URIs |
| nativekit-tree | Box, controlled Gluestack Checkbox, TextField | Hierarchical tree model and FlatList virtualization |
| nativekit-patterns | Box, Surface, theme variables | Native SVG pattern geometry |
| nativekit-brand-uvse | Box and themed text | Original SVG brand mark |
| nativekit-charts | Box, themed text, legend and tooltip | SVG chart geometry and math |
| nativekit-icons | Shared semantic theme colors | Lucide and Ionicons; no redundant Gluestack wrapper |
| nativekit-motion | Box and themed status text | Lottie with reduced-motion fallback |
| nativekit-a11y | Box and themed informational surfaces | react-native-a11y focus handling |

All extension packages now require `@uvse/nativekit >=0.2.0-alpha.1` and are versioned 0.2.0-alpha.1.

## Central styling

Both Expo examples import `@uvse/nativekit/styles.css` after the four Tailwind CSS v4 / NativeWind v5 layers.
The shared stylesheet publishes tokens and `@source inline()` utilities used in optional extension package output.
`pnpm verify:extension-style` checks literal extension classes, core peer dependency requirements and both Expo host configurations.
This is source validation only, not proof that a packed Android/iOS build renders correctly.

NativeWind 5.0.0-rc.1 and react-native-css 3.1.0-rc.1 must be installed as an exact pair.
NativeWind RC1 is not production stable and targets Expo 57 in its release audit; this repo targets Expo SDK 58.

## Release gates

1. Regenerate and commit a correct pnpm lockfile; verify frozen install.
2. Run pnpm verify, both Expo typechecks, and Expo install --check.
3. Pack all ten packages, check their CSS/class names in a clean pnpm consumer.
4. Validate Android and iOS native builds, physical phone/tablet UI, orientation and screen readers.
5. Resolve GitHub Actions startup failures and require jobs to pass.

All wallet/approval screens are previews. The API owns authorization, audit and money movement.

## Selected vs unselected navigation glyphs

`@uvse/nativekit-icons` now includes `StateIcon`, `StateIconButton`, a pure icon-state resolver, and `Ionicon` with separate `name` and `activeName`. `@uvse/nativekit` Tabs and NavigationBar accept `activeIcon`; the same selected route state drives the glyph and the accessible selected state. The Expo showcase now uses distinct icons on its tablet sidebar and mobile tab bar, plus an interactive save/unsave example in the component gallery. No extra NativeWind compiler or global glyph registry is required.
