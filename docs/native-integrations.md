# Optional native integrations: motion, accessibility, icons, tree

> Status: source implemented / experimental. No native build, consumer tarball, device or performance evidence has passed yet. Keep PR #1 as a draft.

## Package boundary

| Package | What it adds | Third-party dependency | Intended host |
| --- | --- | --- | --- |
| @uvse/nativekit-motion | LottieIllustration, MotionStatus, motionPresentation | lottie-react-native 7.5.x | Expo dev builds, bare RN |
| @uvse/nativekit-a11y | AccessibleFocusFrame, AccessibleFocusTrap, AccessiblePaneTitle, AccessibleScreenChange, AccessibleAction, FocusOrder, FocusIndex | react-native-a11y 0.9.x | Expo prebuild / native development builds, bare RN |
| @uvse/nativekit-tree | TreeMultiSelect, TreeSingleSelect and immutable hierarchy helpers | React Native only; no tree vendor dependency | All consumers |
| @uvse/nativekit-icons/ionicons | Ionicon alongside existing Lucide Icon | @react-native-vector-icons/ionicons 14.x | Hosts choosing this font family |

Core @uvse/nativekit, workflows, file UI and chart primitives do not import these native integrations. React, React Native and applicable native packages are peers to avoid duplicated native modules.

## Lottie

Verified upstream release at the time of this change: lottie-react-native 7.5.0, which supports RN 0.84+. The current NativeKit showcase uses Expo SDK 57 / RN 0.86.3; compatibility is plausible but **unverified in this repo**.

Use LottieIllustration with a local JSON source supplied by the host; default autoPlay=true and loop=false. It replaces motion with static, labeled fallback content when the OS requests reduced motion. MotionStatus is controlled by app-provided status and cannot mark backend operations as successful. Do not treat animation completion as payment, file, import or workflow completion. Avoid remote/unlicensed animation downloads in the library.

Original sample animation resides in examples/native-integrations/assets/pulse.json. Do not add third-party Lottie animations without source attribution, licenses and size reviews.

## Accessibility

react-native-a11y 0.9.1 combines screen-reader traversal, focus traps, keyboard support and announcements. Its A11y.FocusTrap must be rendered within an A11y.FocusFrame. NativeKit exposes opt-in wrappers. The library is native: **not Expo Go compatible**; run Expo prebuild/run:android/run:ios and test real VoiceOver/TalkBack and physical keyboard focus.

Do not install both react-native-a11y and its split packages react-native-a11y-order / react-native-external-keyboard; upstream treats them as mutually exclusive. Use native Text and Pressable primitives where possible; install this package only for screens needing advanced focus behavior, such as modal overlays and complex workstation keyboard navigation.

Never announce OTP values, recovery codes, passwords, financial secrets, customer documents or keys to screen readers or telemetry. AccessibleAction must retain an explicit action label, not decorative icon-only control.

## Modern icon family

Expo now recommends selective @react-native-vector-icons/* packages rather than the deprecated all-in-one package / @expo/vector-icons wrapper. Existing Icon continues to use Lucide. The optional Ionicon lives behind the dedicated import:

    import { Ionicon } from '@uvse/nativekit-icons/ionicons';

The host installs @react-native-vector-icons/ionicons. The adapter uses the dynamic import path; static font imports need their corresponding Expo config plugin. Do not load all icon families by default. Audit app font setup, tree shaking, icon licensing and Android/iOS font rendering.

## Hierarchical selection and third-party trial

Current npm react-native-tree-multi-select 3.0.6 has strong FlashList virtualization and optional drag-and-drop, but its Expo/React Native integration may pull an older icon pathway. Rather than make that package mandatory for every NativeKit consumer, @uvse/nativekit-tree implements a small first-party accessible, controlled selection layer built on FlatList.

TreeMultiSelect offers: immutable IDs, partial selection, select/clear subtree, disabled subtrees, max leaf-selection cap, controlled expansion, filtering (keeping matching ancestors) and virtualized rows. TreeSingleSelect offers a radio-style selector. Tree model includes validateTree, normalizeTreeSelection, toggleTreeSelection, treeCheckState and flattenVisibleTree.

Limitations: controlled components are not permission enforcement; no drag-and-drop yet; no remote/lazy-loaded children; recursion and full-tree selection recomputation need performance profiling at 1k/10k/50k nodes. Do not enable reparenting of business entities without app/backend rules and authorized conflict resolution. Compare the third-party package in a future benchmark before deciding to adopt an adapter.

## Chart evaluation

Keep the existing SVG line, bar, donut, ring, legend and tooltip display components. Do **not** add expo-charts as a mandatory dependency yet. Prototype it separately on Expo 57 / 58 and measure accessibility, performance, memory, Expo-native build compatibility and bundled artifact size. Select one adapter only if it improves production use.

## Other libraries and ownership

| Candidate | Decision |
| --- | --- |
| React Native Elements / gluestack | Component reference only; do not add a second design system or force NativeWind v5 migration |
| toastify-react-native | Reference for toast UX; retain NativeKit ToastProvider |
| react-native-multiple-image-picker | App-level image picker alternative; try expo-image-picker first |
| react-native-onyx | App-level persistence/offline evaluation, not core or financial ledger |
| react-native-android-location-enabler | Defer until location is a verified UVSE feature |
| react-native-pdf-light | Optional UVSE document-viewer adapter; verify native build |
| expo-build-disk-cache | Local UVSE development tooling experiment only |
| expo-charts | Isolated charts benchmark, not adopted |
| react-native-biometrics | Prefer app-level expo-local-authentication / expo-secure-store first, with server-authoritative auth |

## Current Expo compatibility

Baseline showcase: Expo 57.x, RN 0.86.3, React 19.2.3, NativeWind 4.2.7. As of November 2026 Expo SDK 58 targets RN 0.88 / React 19.3; do not upgrade libraries and both UVSE apps without staged tests. The native-integrations example uses SDK 57 intentionally, aligned with the baseline.

## Development and validation

1. Install with Node 24 + pnpm 12; run pnpm build, typecheck, test and verify.
2. Run pnpm pack:local and inspect artifacts/SHA256SUMS (eight archives).
3. Run smoke:packed:android and smoke:packed:ios (six ordinary archives).
4. Run smoke:packed:native:android and smoke:packed:native:ios (all eight). These are JS exports, **not native binary acceptance**.
5. Run native example on Android with Expo run:android and on macOS with run:ios. Test accessibility, fallback behavior, animation lifecycle and icon font loading.
6. Validate physical devices, architecture settings, keyboard navigation, TalkBack, VoiceOver, large fonts, dark mode and reduced motion.
7. Only after these passes may artifacts be copied and version-pinned into the two UVSE Mobile apps.

Authoritative upstream references: https://github.com/lottie-react-native/lottie-react-native ; https://github.com/ArturKalach/react-native-a11y ; https://expo.dev/blog/moving-away-from-expo-vector-icons ; https://www.npmjs.com/package/react-native-tree-multi-select .
