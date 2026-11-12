---
name: nativekit-people-branding
description: Build accessible palette-aware people management presentation, welcome screens, avatar stacks and dashboard widgets without embedding business IAM.
---
# NativeKit people, branding and palettes
1. Read docs/people-widgets-branding.md, docs/design-system.md, AGENTS.md and STATUS.md.
2. Preserve all base swatches and ramp shades from the user-supplied palette file, scoped by palette and swatch index. Never use global colliding CSS variable names.
3. Keep success/warning/error semantic role colors distinct from brand decoration. Check contrast in both theme modes.
4. Keep the uploaded UVSE SVG in the opt-in brand package. Generic BrandProvider must allow arbitrary tenant logo renderers.
5. PeopleDirectory, person cards and avatar status are display primitives; app/API owns membership, invitations, role grants, authorization, notification and activity truth.
6. Include welcome/auth templates without assuming open public registration. Do not persist credentials in core.
7. Widgets must display app-provided data; loading/empty/error states and accessibility labels are mandatory.
8. Add pure tests, Expo fixtures, README, screenshots after actual device acceptance, and documented tarball checks.
