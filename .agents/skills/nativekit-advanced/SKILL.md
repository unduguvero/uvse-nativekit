---
name: nativekit-advanced
description: Build/harden advanced NativeKit form, table, overlay, animation, chart or workflow components, with packed Expo consumer tests and accessibility checks.
---
# Advanced NativeKit components
1. Read AGENTS.md, STATUS.md, docs/advanced-components.md and docs/component-catalog.md.
2. Define generic props, state machine, accessible error/recovery behavior and reduced-motion contract before writing code.
3. Separate view state from remote business authority. Fields never enforce server-side permissions or settlement.
4. Prefer injected adapters for optional native modules (picker, image, blur, navigation); avoid mandatory Expo dependencies in core.
5. Test pure normalization/sorting/workflow logic and component interactions. Show loading, empty, error, success and disabled states.
6. Export only documented public APIs; ensure work with built tarballs and singleton React/native peers.
7. Add showcase examples for compact phone and expanded tablet; test TalkBack, VoiceOver, orientation and large text.
8. Update catalogue, docs, status ledger and unverified work list; no claim of enterprise production readiness without evidence.
