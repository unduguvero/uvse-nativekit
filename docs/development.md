# Development and contribution guide

Node 24 / Corepack pnpm 12. Use fresh feature branches. Work in packages/nativekit for generic components; packages/nativekit-workflows for controllers; chart/icons integrations remain optional. Add a story in examples/expo-showcase.

Build: corepack pnpm build
Typecheck: corepack pnpm typecheck
Unit tests: corepack pnpm test
Verify: corepack pnpm verify
Archives: corepack pnpm pack:local

After adding a public export, test on Android/iOS and document it in docs/component-catalog.md. Avoid deprecated APIs, unlicensed assets and new native peer dependencies without compatibility review. Docs should contain verified claims only.

For a code review, check keyboard and screen-reader behavior, focus, loading/empty/error/success, large text, theme token usage, reduced motion, compact/tablet layout and bundled artifact usability.
