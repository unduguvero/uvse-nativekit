---
name: nativekit-component-variants
description: Standardize sizes, tones, shapes, densities, interaction and validation states across NativeKit while preserving API compatibility.
---
# Component variant engineering
1. Read docs/variants.md, AGENTS.md, docs/component-catalog.md, STATUS.md and existing component prop contracts.
2. Define a typed variant recipe using semantic token colors before editing a component. Keep backward compatibility with existing public props.
3. Support only semantically meaningful dimensions per family; do not create combinatorial complexity for irrelevant props.
4. Include default, disabled, pressed/focus, error/success/warning, loading/empty and selected states when applicable.
5. Use shared sizes, tone and spacing/radius primitives. Avoid hardcoded brand-specific colors; use gradient primitives only in opt-in SVG adapter.
6. Add a runnable variations gallery with dark/light/system and phone/tablet presentation; verify compact size touch targets.
7. Add pure resolver and interaction tests; run TypeScript, tarball, Metro and physical-device acceptance.
8. Update docs, snapshots, release log and status accurately; source implementation is not production validation.
