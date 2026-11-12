# NativeKit v1 requirements baseline

## Primary goal
Build a reusable, independently versioned React Native UI kit for **any React Native / Expo app**, to be adopted by two distinct UVSE apps (administration; work/POS) via local .tgz files until publication.

## Functional requirements
**Visual foundation:** light/dark/system-aware themes; semantic colors; font roles; spacing; radii; soft borders; layered surfaces; shadows and elevation; optional gradient/SVG/background/blur modules; icons and data visualizations.

**Forms:** controlled/uncontrolled patterns as appropriate, password visibility toggle, OTP autofill/paste/backspace, labeled fields, validation guidance, switches, checkboxes, radio, selection, date/time, currency and numeric formatting, errors, disabled/loading/focus states.

**Navigation and layout:** top/bottom/rail/side navigation, tabs, segmented controls, responsive phone/tablet/foldable layouts, landscape and keyboard accommodation, master-detail and multi-column data.

**Data:** cards, metrics, status chips, tables, lists, virtualized rows, sorting/filtering/pagination, timelines, empty/no-result views and skeleton layouts. No business-domain assumptions.

**Workflows:** stepper, wizard, onboarding, progress, checklist, review/submit, draft/pause/resume, async validation, conditional branches, failure recovery, blocked and awaiting approval, pending-sync versus confirmed completion.

**Feedback:** toasts, alerts, banners, loading overlays, snackbars, screen-level empty/loading/error/success/offline/unauthorized/partial-success/maintenance/session-expired states, persistent recovery actions and service-error disclosure.

**Motion:** coherent transition tokens; reversible interactions; reduced-motion compliance; stable 60fps targets on supported devices (measure, do not promise); skeleton pulse; animations and optional gesture integrations.

## Nonfunctional requirements
- Deterministic styling from compiled tarballs; optional NativeWind v4 integration.
- No dependency on UVSE business data; no embedded tenant, company, branch or role logic.
- Type-safe component APIs, public export map, strict TypeScript, semver and deprecation policy.
- Accessible labels, 44–48 dp controls where possible, visible focus, scaling, contrast and localization/RTL tests.
- Android+iOS support across current supported Expo matrix; no accidental duplicate native modules.
- CI, source checks, packed artifact integrity, Expo showcase and real-device acceptance.
- Security: avoid secret persistence/logging; hide sensitive content in previews; backend remains authorization and financial authority.
- Local archive distribution must work with no private npm publication; include exact checksums and deterministic package versions.

## Version-1 release exit criteria
All baseline component families demonstrated and documented; clean tarball installs in independent applications; unit/interaction/visual/accessibility tests pass; physical phone and tablet acceptance completed; monitoring for regressions exists; no known critical/high security issues; performance measured and documented.

Status must distinguish delivered from proposed work. See STATUS.md.

## Identity, legal and file handling
Include generic brand logo/header/identity, configurable heading/body/mono/display/numeric font roles, sections, HTTPS links and internal router adapters. Support masked recovery code generation display, verification input, explicit reveal/export, and consent required/optional choices with policy versions. Do not persist secrets or claim consent evidence in UI.

Support generic file metadata validation, image/document preview, per-file and bulk upload queues, progress, cancellation, retry, intermediate processing status, and download/share actions. Apps supply native picker and secure network/download transport; the backend retains authoritative authorization and file-security checks. Distribute the files package as a fifth immutable local `.tgz`.

## Optional native integration criteria
The core must render without native animation, advanced keyboard, font-icon family or vendor tree selection. Add eight independently packable .tgz packages, including Lottie reduced-motion semantics, accessible focus trap and keyboard controls, opt-in modular icons and controlled searchable tree single/multi-select. Every component must have clear loading/error/disabled/empty states where relevant and accessible labels.

Validate runtime and TypeScript on actual packed Expo consumers and native Android/iOS development builds, not only a workspace demo. No backend privilege, financial completion or status must be inferred from UI animations, trees or client-only selection.

## Patterns and consistent component variations
Use the six user-supplied SVGs as a separate optional @uvse/nativekit-patterns package with script/raster-free geometry and documented provenance. Default to subtle semantic colors from NativeKitProvider; support dark/light/system, explicit hex colors, opt-in vibrant brand palettes, color/tone, intensity/opacity, scale, fitting and rotation. Blend with optional gradients and support backgrounds, sheets, sections, placeholders, card surfaces, container edges and dividers.

Centralize meaningful sizes, densities, shapes, tones, states and visual variants; update buttons, cards and form fields first, then overlays, navigation, feedback, data, files and workflows. Preserve existing prop names/aliases, include gallery examples and test matrices; no universal prop should be imposed on components where it does not make sense.
