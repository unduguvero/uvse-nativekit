# NativeKit optional native integrations example

This Expo 57 example isolates native dependencies that must not be required by ordinary NativeKit consumers:

- lottie-react-native 7.5.x
- react-native-a11y 0.9.x
- @react-native-vector-icons/ionicons 14.x

It contains an original Lottie pulse JSON authored for this repository, a modal focus-trap demonstration and one modular icon. No business data, API calls or authentication.

## Local
1. Use Node 24 / Corepack pnpm 12; install and build at the repository root.
2. Android development: corepack pnpm --filter @uvse/nativekit-native-integrations android.
3. iOS development on macOS: corepack pnpm --filter @uvse/nativekit-native-integrations ios.
4. Expo Go cannot run this example because react-native-a11y uses native code.
5. Test screen reader, physical keyboard, orientation, reduced motion and the focus trap on real devices.

## Tarball smoke
Use corepack pnpm pack:local, then corepack pnpm smoke:packed:native:android and smoke:packed:native:ios.
These commands export JS bundles only, not native binaries or verified native module startup.

## Shared component foundation

This native development-build example now uses `NativeKitUIProvider` and loads `global.css` from App.tsx. Metro uses NativeWind v5 RC1, PostCSS loads Tailwind CSS v4, and the stylesheet imports `@uvse/nativekit/styles.css`. The app includes SafeAreaProvider and paired `nativewind@5.0.0-rc.1` / `react-native-css@3.1.0-rc.1`. Reinstall packages and rebuild native code before device QA.
