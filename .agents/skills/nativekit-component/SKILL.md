---
name: nativekit-component
description: Implement or refactor reusable React Native NativeKit components, tests, documentation and showcase examples.
---
# NativeKit component authoring
1. Read AGENTS.md, docs/requirements.md, docs/design-system.md and catalogue row.
2. Specify typed props, controlled state contract, semantic tokens and a11y semantics before implementation.
3. Use React Native primitives; avoid UVSE-specific business references and mandatory Expo imports in core.
4. Implement idle/pressed/focus/disabled/loading/error states as appropriate; support dark/light, font scaling, RTL and reduced motion.
5. Provide stable exports, documentation, example showcase usage and unit/interaction tests.
6. Test from packed archive, not only linked TS source; verify Android/iOS and compact/tablet.
7. Update component catalogue and STATUS.md to S only for implemented source, V only with device/CI evidence.
