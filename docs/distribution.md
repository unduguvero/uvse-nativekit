# Local NativeKit .tgz distribution

All ten packages are **unpublished**. NativeKit creates `.tgz` archives (npm's tar.gz convention) for future isolated consumption in UVSE Expo apps and unrelated React Native clients. No production app consumes this kit yet.

## Package inventory

| Package | Archive | Intended consumers |
| --- | --- | --- |
| @uvse/nativekit | uvse-nativekit-0.2.0-alpha.2.tgz | All |
| @uvse/nativekit-workflows | uvse-nativekit-workflows-0.2.0-alpha.1.tgz | Apps using wizards and state machines |
| @uvse/nativekit-charts | uvse-nativekit-charts-0.2.0-alpha.1.tgz | Apps rendering SVG charts |
| @uvse/nativekit-icons | uvse-nativekit-icons-0.2.0-alpha.1.tgz | Apps choosing Lucide or modular icon subpaths |
| @uvse/nativekit-files | uvse-nativekit-files-0.2.0-alpha.1.tgz | File and bulk-transfer UI |
| @uvse/nativekit-tree | uvse-nativekit-tree-0.2.0-alpha.1.tgz | Hierarchical selection |
| @uvse/nativekit-motion | uvse-nativekit-motion-0.2.0-alpha.1.tgz | **Optional** native Lottie integration |
| @uvse/nativekit-a11y | uvse-nativekit-a11y-0.2.0-alpha.1.tgz | **Optional** native focus and keyboard integration |
| @uvse/nativekit-patterns | uvse-nativekit-patterns-0.2.0-alpha.1.tgz | Theme-aware vector overlays and patterned UI surfaces |
| @uvse/nativekit-brand-uvse | uvse-nativekit-brand-uvse-0.2.0-alpha.1.tgz | Optional user-supplied UVSE vector mark; generic apps need not install |

All version identifiers are pre-release examples and must change when archive bytes change. Do not overwrite the contents of the same immutable version.

## Build and verify

Run from NativeKit repository root with Node 24 and Corepack pnpm 12:

```bash
corepack pnpm install
corepack pnpm verify
corepack pnpm pack:local
cd artifacts && sha256sum -c SHA256SUMS
```

The archives and checksums appear in ignored `artifacts/`. No registry publication occurs. CI uploads the artifacts when it runs successfully. **The current PR has not passed its build/pack gates because Actions reports startup_failure before jobs begin.**

## Install in uvse-mobile

After acceptance, copy the exact approved archives and SHA256SUMS into `uvse-mobile/vendor/`. Both apps can reference the same archives from their respective `apps/admin` or `apps/work` package manifests:

```json
{
  "dependencies": {
    "@uvse/nativekit": "file:../../vendor/uvse-nativekit-0.2.0-alpha.2.tgz",
    "@uvse/nativekit-workflows": "file:../../vendor/uvse-nativekit-workflows-0.2.0-alpha.1.tgz",
    "@uvse/nativekit-charts": "file:../../vendor/uvse-nativekit-charts-0.2.0-alpha.1.tgz",
    "@uvse/nativekit-icons": "file:../../vendor/uvse-nativekit-icons-0.2.0-alpha.1.tgz",
    "@uvse/nativekit-files": "file:../../vendor/uvse-nativekit-files-0.2.0-alpha.1.tgz",
    "@uvse/nativekit-tree": "file:../../vendor/uvse-nativekit-tree-0.2.0-alpha.1.tgz",
    "@uvse/nativekit-patterns": "file:../../vendor/uvse-nativekit-patterns-0.2.0-alpha.1.tgz"
  }
}
```

Only applications using Lottie or advanced native accessibility should also add `@uvse/nativekit-motion` or `@uvse/nativekit-a11y` archives and matching native peer dependencies. The `@uvse/nativekit-icons/ionicons` subpath requires @react-native-vector-icons/ionicons installed in the app; Lucide remains the default adapter.

Install from the uvse-mobile workspace root and commit `vendor/`, SHA256SUMS and `pnpm-lock.yaml` together. Peer modules React, React Native, SVG, Lottie, font icons and native a11y must resolve as singletons. No business-specific code or auth credentials belong inside the archives.

## Isolated consumers

Two separate examples test tarball usage, without relying on a sibling NativeKit checkout:

```bash
corepack pnpm smoke:packed:android
corepack pnpm smoke:packed:ios
corepack pnpm smoke:packed:native:android
corepack pnpm smoke:packed:native:ios
```

The baseline Expo consumer installs **seven** base/UI archives; the optional native example installs **all nine**. The smoke scripts check package metadata and export Metro JS bundles. This is **not** Android/iOS native binary signing, physical-device acceptance or proof of Lottie/a11y runtime behavior.

Native integrations require Expo prebuild or run:android/run:ios and physical-device acceptance; react-native-a11y cannot run in Expo Go. Do not claim TypeScript, CI, Metro or device success until jobs have actually passed and STATUS.md records evidence.

## Release rules

- Never rely on an unpublished registry dependency or sibling workspace source during tarball consumer tests.
- Inspect the archive manifests, exports, `package/lib/index.js` and declaration files.
- Install optional peer native modules in the app, not in NativeKit core.
- Keep separate compatibility for Expo SDK 57/RN 0.86.3 and any future SDK 58 migration.
- Store exact SHA256 sums and unique version IDs; compare changes in release notes.
- Validate React singletons, permissions, media assets, accessibility and reduced motion.
- Do not publish to npm or merge the production PR unless explicitly approved and release checks pass.

See [native integrations](native-integrations.md), [verification](verification.md), and ../STATUS.md.

Pattern assets are generated TS modules in the package and compiled into `lib/`, so a tarball consumer needs only `react-native-svg`; no raw SVG loader or access to the user's original ZIP is necessary. Treat the current `0.1.0` as unreleased and bump to immutable versions when accepted.

## Current packaging update
The packer now creates ten tarballs. The baseline isolated Expo consumer installs eight packages (excluding nativekit-motion and nativekit-a11y), because it uses the SVG patterns and optional UVSE brand. The native isolated consumer installs all ten; neither bundle test substitutes for native binary acceptance. Check SHA256SUMS and update dependent app lockfiles only after verified builds.

## Gluestack source and CSS verification

The core package is a pre-release `0.2.0-alpha.2` with 38 Gluestack component families, semantic typography defaults, MIT attribution and a `styles.css` file. The isolated consumer test now derives exact archive filenames from each package manifest rather than assuming every package is version 0.1.0. It verifies the stylesheet is present, NativeWind v5/react-native-css and Gluestack dependencies are installed, and the Expo bundle can be exported. Run the full native build and device QA before publishing.

## Shared CSS in isolated extension archives

Supporting packages use Gluestack via public core exports, not ten Tailwind configurations. The core tarball ships `styles.css` and its `@source inline()` safelist for literal extension classes. A separate `pnpm verify:extension-style` guard checks consistency before packaging. Both Expo hosts import that stylesheet. The RC1 dependency pair and Expo SDK 58 still require a clean frozen install and real native-device acceptance.
