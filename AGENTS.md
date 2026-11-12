# UVSE NativeKit — agent engineering contract

## Mission
Implement a **generic**, themeable, accessible, production-quality React Native/Expo UI library. The component API is reusable outside UVSE, including bare React Native hosts. No retail, user/role, tenant, API, auth, stock or POS business behavior is allowed in core components.

## Required starting reads
1. README.md and STATUS.md (truthful status)
2. docs/requirements.md and docs/architecture.md
3. docs/component-catalog.md, docs/advanced-components.md and docs/design-system.md
4. docs/verification.md and docs/distribution.md
5. Relevant local skill: .agents/skills/nativekit-component, nativekit-workflow, nativekit-release.

## Non-negotiable rules
- Read the installed Expo/React Native/NativeWind version matrix before upgrading dependencies. Prefer stable releases and compatible SDK-managed native versions. Never introduce deprecated APIs.
- React and React Native are peer dependencies. Avoid duplicate React/native modules in packed consumers.
- Default components must render without Tailwind source scanning, even from a tarball. NativeWind is an optional enhancement for consumers, not a substitute for deterministic default styling.
- Use semantic theme roles. Do not hardcode UVSE colors, fonts, branding or role names into generic components.
- Meet WCAG-oriented accessibility needs: labels, touch target, contrast, focus, screen-reader announcements, font scaling and reduced-motion behavior.
- Support compact/medium/expanded layouts and device rotation. Do not infer a tablet solely from OS or platform.
- Show persistent error context. Do not replace a failed mutation with a brief toast alone.
- Do not mark workflow/payment/stock success before the authorized server confirms it. Local pending_sync is distinct from completed.
- Never log or persist passwords, recovery codes or OTP values inside library components.
- New public exports require documentation, unit/interaction tests and showcase stories.
- Protect semantic versions: no breaking changes in patch releases. Record changes in CHANGELOG and component status inventory.
- No speculative claims that CI, device validation, or production readiness have passed. A scaffold is not a verified release.
- Maintain versioned .tgz builds and SHA256SUMS; package test must use the archives, not only source imports.
- Do not embed unpublished absolute GitHub paths, credentials, registry tokens or personally identifying data.

## Done definition
Code builds and typechecks; unit/interaction tests pass; packaged archive exports verified; clean Expo consumer builds on Android and iOS; real phone/tablet tests; a11y/motion coverage; docs and status updated; release notes and checksums produced.

## Source control
Use a feature branch and PR. Never merge code merely because it was generated. Inspect Actions results, acknowledge residual gaps, and do not overwrite unrelated work.

## Sensitive UI requirements
- Recovery codes: masked by default, no secret logging/storage, host-authorized reveal and screenshot/clipboard protection.
- Consent: required and optional choices distinct, policy versions explicit; backend records evidence and revocation.
- File transfer: no token/MIME trust, network assumptions, implicit permission grants, or false 100%-equals-success; keep `processing` separate.
- Branding: app-provided identity and font asset registration; generic library remains product independent.
- Fifth `nativekit-files` package must pass pack + isolated consumer install along with the other four.

## Optional native integration rules
- Read docs/native-integrations.md and use skills/nativekit-native-integrations or nativekit-hierarchical-selection for these modules.
- Keep Lottie 7.x, react-native-a11y 0.9.x, Ionicons 14.x and @uvse/nativekit-tree isolated from core UI.
- `AccessibleFocusTrap` must be nested inside `AccessibleFocusFrame`. Expo Go cannot validate react-native-a11y.
- Lottie status is decorative; the host backend decides actual operation completion. Respect reduced-motion and licenses.
- Tree selection must be generic and controllable, with mixed states, enabled node restrictions and testable limitations. Never use selection state alone as an IAM permission grant.
- Document pack and native acceptance for all eight tarballs; avoid claiming any Expo/Metro/native checks passed while Actions reports startup_failure.

## SVG pattern and variant rules
- Read docs/patterns.md, docs/variants.md and the specialized agent skills before editing new SVG geometries or component variation APIs.
- Never ship raw external SVG XML/image data into runtime; only reviewed local paths with sanitized color slots and validated hex palette values.
- Subtle, semantic token defaults; gradients and vivid patterns opt-in; accessible text contrast on top of all decorations.
- One optional ninth `@uvse/nativekit-patterns` tarball; no new hard dependency in core and no SVG-loader requirement for consumers.
- Share typed sizes, densities, shapes and tones across meaningful families; preserve legacy public props and test all supported variants on real devices.

## User-supplied reference handling and palette/people components
- The source palette file is a mixed Markdown/JSON/CSS reference, not valid CSS. Preserve shade stops scoped to palette and swatch, never create clashing global variables.
- Keep semantic state colors independent from brand presets and verify contrast on actual foreground/background pairs.
- The UVSE SVG logo belongs only in the optional brand package; generic core accepts tenant/app-provided logoRenderer.
- Button groups, avatar groups, people directory and widgets must provide accessible states but never decide permissions, server membership or final monetary values.
- WelcomeScreen must not imply public self-registration where host is invitation-only.
- The 30 uploaded reference JPGs are not vendored or redistributed. Record source inspiration accurately and avoid assuming ownership rights to third-party UI imagery.
