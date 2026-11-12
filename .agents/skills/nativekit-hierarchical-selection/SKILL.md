---
name: nativekit-hierarchical-selection
description: Engineer accessible tree single/multi-select controls, controlled selections, node validation and large-tree performance tests.
---
# Hierarchical selection
1. Read docs/native-integrations.md, docs/component-catalog.md, STATUS.md and AGENTS.md.
2. Keep node IDs generic, do not embed permission grants or organization-specific business rules.
3. Validate uniqueness, cycles and disabled subtrees; preserve controlled selection and expansion.
4. Preserve ancestors when filtering; expose checked, mixed and unchecked to screen readers; support full keyboard access.
5. Limit checked leaf selections atomically; never partially apply a selection that exceeded limits.
6. Benchmark 1k, 10k and 50k nodes, large font sizes and compact/tablet layouts before declaring enterprise performance.
7. If experimenting with react-native-tree-multi-select, compare its FlashList, drag/drop, icon footprint and Expo compatibility in a sandbox rather than adopting it silently.
8. Update public docs, tests, gallery and status ledger with actual evidence.
