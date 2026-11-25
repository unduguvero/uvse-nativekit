# UVSE NativeKit — engineering contract

## Mission
Build a reusable, accessible, secure enterprise-grade React Native design system for the Undugu Vero workspace. Core components must be business-domain-neutral. The showcase may be realistic, but all illustrative organization, wallet and approval data must be plainly marked mock.

## Rules
- Node.js 24.22.3 + pnpm 12.21.0. Expo SDK 58 must match React Native 0.88 and React 19.3. Never use latest-by-default for native packages without Expo compatibility checks.
- Use `expo install --check` to inspect Expo-owned native module compatibility. Apply only specific reviewed package changes, lock dependencies and check in a fresh lockfile. CI uses a frozen lockfile.
- This greenfield overhaul deliberately adopts NativeWind 5.0.0-rc.1 and react-native-css 3.1.0-rc.1 as an exact, paired prerelease stack. Do not treat NativeWind RC as production-stable. Avoid mixing preview/RC dependencies, and validate against Expo SDK 58 on real devices.
- React, React Native, NativeWind and native animation engines are peer dependencies of the core library. Gluestack runtime modules are direct dependencies. Do not bundle React/RN. Preserve packed tarball consumer tests.
- Types are strict; avoid `any` and deprecated React Native APIs. Add tests for every new export and feature.
- Use theme tokens, semantic surfaces, safe areas, adaptable dimensions, reduced motion, sufficient contrast, keyboard and screen-reader UX.
- Touch targets should be at least 44x44 logical points. Respect font scaling and display rotation; never hardcode tablet detection to platform=android.
- Never grant permissions based on UI state. No hardcoded role policy in the kit. The host `uvse-api` owns authorization and money movement.
- Financial submissions, approvals, transactions, balances, and bank/provider events must be confirmed by the server. `pending` is not `completed`. Report errors persistently.
- Password, OTP, recovery codes, access tokens and personal data must never be logged, copied into demo fixtures or sent to analytics by the kit.
- Consent evidence and workflow approvals belong to the backend. Documents must be validated by the host and uploaded with proper permissions.
- Accessibility and responsive navigation require Android/iOS phone and tablet acceptance.
- Keep this transferred Undugu Vero repository independent. Do not publish packages or change repository visibility without explicit authorization.
- Do not label code enterprise-ready without green CI, device acceptance, dependency/license review, packed consumer validation and a tagged release.

## Current focus
- Regenerate `pnpm-lock.yaml` for Expo 58.
- Run source typecheck and test all 10 packages; fix removed RN 0.88 APIs.
- Verify Expo showcase Android/iOS exports and native app builds.
- Verify original UVSE icon generation and package audits.
- Take phone/tablet screenshots and improve visual hierarchy, keyboard interactions and a11y.
- Wire reusable packages into `uvse-mobile` only after versioned distribution is verified.

## Source control
Use feature branches and draft pull requests for unverified migrations. Never merge until required checks pass. Make no unsupported claims of test success. See STATUS.md and docs/UVSE-IMPLEMENTATION.md.

## Gluestack v5 reference-showcase integration (2026-11-12)

- Read `docs/DESIGN-REFERENCE-20261112.md` before changing the showcase.
- Upstream Gluestack v5 source now belongs in `packages/nativekit/src/ui` and is MIT-licensed; preserve `packages/nativekit/LICENSE.gluestack` and attribution. The Expo showcase must import those compiled package exports, not local copies.
- Tailwind v4 uses CSS-first tokens in `global.css`; **do not** add a Tailwind v3 `tailwind.config.js` or NativeWind v4 Babel plugin.
- Compile against `@gluestack-ui/core@^5`, `@gluestack-ui/utils@^5`; NativeWind v5 is preview quality and must not be called stable.
- There are no production consumers yet. Breaking API changes are allowed on the draft branch; new production consumers must use the public `@uvse/nativekit/ui/*` exports and NativeKitUIProvider. Never import private source paths.
- Test style/className mapping in clean package installation; class scan and source copying are not proofs of packed consumer compatibility.
- Use pale blue-gray surfaces, blue/teal contour hero, navy text, compact grouped sidebar, 5 mobile tabs, semantic error/approval colors.
- Avoid real financial success from local-only preview callbacks; backend is authoritative.

## Shared UI foundation acceptance

The core package now owns 38 Gluestack source families plus its stylesheet, theme bridge and composite controls. Test a genuine `npm pack`/`.tgz` consumer, not only workspace imports. The package stylesheet must be retained in tarballs and marked side-effectful, and Tailwind v4 must scan compiled classes through its explicit `@source` directive. NativeKitUIProvider supplies both Gluestack contexts and NativeKit feedback; do not nest a second provider in example applications. Keep the PR in draft until all builds and device acceptance pass.

## Extension component styling

Use the public `@uvse/nativekit/ui/*` Gluestack exports for visual components. Keep SVG, Lucide/Ionicons, Lottie and native accessibility integrations for their specialized rendering. Do not create nine separate Tailwind configurations. Every new literal `className` in extension packages must be safelisted in `packages/nativekit/styles.css` and checked by `pnpm verify:extension-style`. Both Expo examples pin NativeWind 5.0.0-rc.1 with react-native-css 3.1.0-rc.1. This RC1 pairing is only upstream-tested for Expo 57; Expo SDK 58 remains a separate acceptance gate.

## Deprecated API policy (mandatory)

- Do not introduce APIs or types marked `@deprecated` in the supported React, React Native, Expo, TypeScript, Gluestack, NativeWind, or installed dependency versions. Check editor diagnostics and dependency changelogs before editing component code.
- Use `React.ComponentRef<typeof Component>` rather than the deprecated `React.ElementRef<typeof Component>`. For React 19, prefer public component props, and do not import unstable React Native private type paths.
- Before creating a new type helper, wrapper, icon adapter, or component, search the existing source and replace old deprecated aliases rather than copying them. Keep component props and refs strongly typed; never hide new errors with `any`, `@ts-ignore`, `@ts-nocheck`, or blanket `@ts-expect-error` comments.
- Run `pnpm verify:deprecations` and `pnpm typecheck` before committing. The guard runs regression tests to verify both forbidden and allowed syntax. `pnpm verify` runs the automated deprecation guard before building. This guard blocks known deprecated React aliases; it is not a substitute for reviewing other `@deprecated` diagnostics.
- When a dependency deprecates an API, document the migration and add a new rejection pattern and regression test for that API. Avoid pinning older versions merely to silence deprecation warnings.

## TypeScript check/build performance

- Core NativeKit typecheck and declaration build use separate incremental TypeScript caches (`tsconfig.typecheck.tsbuildinfo` and `tsconfig.build.tsbuildinfo`), which are gitignored. Preserve these across local runs; do not commit them.
- During local iteration prefer `pnpm --filter @uvse/nativekit typecheck`. Run `pnpm --filter @uvse/nativekit build` when exports/types are ready; declaration generation can reveal additional TS2742 errors.
- Use `pnpm --filter @uvse/nativekit typecheck:timed` and `pnpm --filter @uvse/nativekit build:timed` for `--extendedDiagnostics` when performance regressions are reported. Record wall-clock, memory and TypeScript check/emit time before introducing workarounds.
- Never disable `strict`, `declaration`, or required validation solely to improve benchmark numbers. A cold run still must process the project once, and cache gains depend on which files changed.

## Core component source architecture

- Keep Gluestack primitives in `packages/nativekit/src/ui/` and NativeKit
  compositions in `src/components/<category>/`. A composition can import a
  primitive; a primitive must not import a composition.
- Shared theme contracts live in `src/theme/`, providers in `src/providers/`,
  and pure helpers in `src/utils/`. Keep component-specific types and hooks
  beside their owner instead of creating empty catch-all folders.
- Use direct module-relative dependencies internally; do not import a category
  barrel from a module within that same category. This avoids circular
  dependencies and declaration-type expansion.
- Preserve `ToggleGroup` for controlled selection and `ActionGroup` for
  independent commands. The Gluestack `ButtonGroup` remains a primitive and
  the root convenience alias is `PrimitiveButtonGroup`.
- Consumer imports must use `@uvse/nativekit/ui/*`,
  `@uvse/nativekit/components/*`, `@uvse/nativekit/providers`, `/theme` or
  `/utils`; never import private `src/` paths.
- Update the canonical source-derived registry in the root README with
  `pnpm verify:component-inventory:write`, then run
  `pnpm verify:component-inventory`. Do not hand-maintain a competing registry
  in the package README.

## Workspace execution

- This repository is the independent `unduguvero/uvse-nativekit` checkout under `/home/mianni/Projects/unduguvero`. Use `gh-unduguvero` for authenticated GitHub CLI operations and verify the `unduguvero` account; remotes use SSH identity `github-unduguvero`.
- Pin commands to Node.js 24.22.3 and pnpm 12.21.0 via `fnm exec --using=24.22.3 -- corepack pnpm ...`. Do not change global defaults or make broad dependency upgrades as part of toolchain alignment.
- Use `expo install --check` to inspect compatibility. Apply only a specific, reviewed package repair; avoid `expo install --fix` as a blanket upgrade. Keep the checked-in Expo/RN compatibility and packed-consumer gates.
- Never reset or reseed reusable `uvse_e2e`; inspect with read-only queries and use the guarded disposable target for mutating tests. Keep `_local` private and out of Git.
- Keep this transferred Undugu Vero repository independent. Do not publish packages or change repository visibility without explicit authorization.
