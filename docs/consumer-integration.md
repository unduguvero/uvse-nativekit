# Consumption contract

The host app provides:
- NativeKitUIProvider, the standard root host for Gluestack, NativeKit themes, overlays, toast context and system light/dark behavior.
- A SafeAreaProvider at app-shell scope; pass safe-area insets to NativeKitUIProvider toastTopInset/toastBottomInset when needed.
- Secure auth/session storage, route navigation and app services; none are imported by NativeKit.
- Native fonts registered by app; do not distribute font binaries from this kit.
- Expo or bare React Native peer dependencies, plus optional react-native-svg/lucide peer modules for graphical packages.
- A full-screen overlay or portal strategy where appropriate.

Example:
    import { NativeKitUIProvider, Button } from "@uvse/nativekit";
    import { Stepper } from "@uvse/nativekit-workflows";

The modules are compiled to lib/ and packed locally. Do not deep-import source paths. No API client or tenant/branch role headers belong in NativeKit.

NativeWind v5 RC1 + react-native-css v3.1 RC1 are required by the source-first Gluestack component layer. Host CSS must import @uvse/nativekit/styles.css after Tailwind v4 and NativeWind imports. The package stylesheet includes explicit src/lib @source directives. See docs/GLUESTACK-NATIVEWIND-V5.md.

Advanced imports: `SelectField`, `MultiSelectField`, `VirtualizedDataTable`, `CommandPalette`, `NotificationCenter`, `ShimmerSkeleton` from `@uvse/nativekit`; `DonutChart`, `GradientButton`, `ImageOverlayCard` from `@uvse/nativekit-charts`; `ResumePrompt`, `GuidedTour`, `ApprovalPanel`, `JobProgressCard` from `@uvse/nativekit-workflows`. Date/time fields require a host-supplied native picker callback. ToastProvider accepts topInset and exposes `notify`, `update`, `dismiss`, `clear`. See docs/advanced-components.md.

## New identity and files integrations
Use BrandProvider/BrandLogo/BrandHeader/Section/Link in core. Recovery and Consent components are controlled; app/backend own MFA reveal authority and policy evidence. `@uvse/nativekit-files` provides DocumentUploader, ImageUploader, BulkUploadManager, useUploadQueue, DownloadButton and FileAttachmentCard. Host supplies picker/transfer/download/share implementations. Never expose signed URLs or credentials in uncontrolled logging. See docs/identity-consent-files.md.

## Optional native adapters
Install `@uvse/nativekit-tree` where hierarchical selection is needed; `@uvse/nativekit-motion` only with a compatible lottie-react-native peer; `@uvse/nativekit-a11y` only with react-native-a11y installed in an Expo native development build; and import `@uvse/nativekit-icons/ionicons` only when the host installs the modern modular Ionicons package. Avoid native dependency or registry fallback in core. See docs/native-integrations.md for SDK pinning and device acceptance.

## New pattern and variant consumers
Install `@uvse/nativekit-patterns` as an optional ninth `.tgz` alongside `react-native-svg`. Import `PatternSurface`, `PatternBackdrop`, `PatternSection`, `PatternEdge`, `PatternPlaceholder` and `PatternProvider`; styles inherit current NativeKitProvider semantic theme tokens by default. `PatternSheetSurface` is decorative only and does not create a real modal. Use `@uvse/nativekit` Button, Card, TextField new variant/size/tone/shape/density props while retaining existing aliases. See docs/patterns.md and docs/variants.md.

## People, widgets, palettes and optional UVSE logo
- NativeKitProvider accepts `mode="system"` and `palette="palette-1"` to `palette-8`; use controlled PaletteSelector/ThemeModeSelector and persist settings in each consuming app.
- BrandProvider supports `logoRenderer` for a fully theme-aware SVG. `@uvse/nativekit-brand-uvse` supplies the user's UVSESymbol but is OPTIONAL and is not a tenant logo default.
- Use ToggleGroup for controlled selection, ActionGroup for independent commands, and AvatarGroup, PeopleDirectory and WidgetGrid for generic people/dashboard presentation. App/API owns identity, memberships, permissions, invitations, paging and confirmed metrics.
- For product/operations screens continue to use server-authorized entity data; widget and avatar status values are UI-only representations.

## Critical: new Gluestack package contracts

Direct subpaths include `@uvse/nativekit/ui/button`, `/ui/card`, `/ui/input`, `/ui/checkbox`, `/ui/modal` and the other source-owned component families. Do not create duplicate UI copies inside the host app. Import package CSS once at the host entrypoint; pin NativeWind 5.0.0-rc.1 with react-native-css 3.1.0-rc.1 and lightningcss 1.30.1. This is still a prerelease stack, requiring real native verification.

## Gluestack-backed extension packages

Workflow, file, tree, chart, pattern, brand, motion and accessibility packages now import core Gluestack-backed primitives. Icons retain Lucide/Ionicons with theme colors. Import the single core CSS file once, and run `pnpm verify:extension-style` after changing any literal className in extension source. Avoid injecting a second `GluestackUIProvider` in nested packages. The native integrations example now shares the same NativeKitUIProvider as the main showcase.
