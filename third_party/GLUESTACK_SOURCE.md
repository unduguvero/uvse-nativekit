# gluestack-ui v5 copied UI primitives

Source: <https://github.com/gluestack/gluestack-ui> (branch main, 2026-11-12)

The files under `examples/expo-showcase/components/ui/` originate in
`src/components/ui/` of gluestack-ui and are supplied under the MIT License.
The license text is preserved in [gluestack-ui.LICENSE](gluestack-ui.LICENSE).

The copied primitives are:

- gluestack-ui-provider
- button
- box
- card
- text

These use official `@gluestack-ui/core` and `@gluestack-ui/utils` packages.
They were copied to source control intentionally: gluestack is a source-first
component system. Later CLI additions must be reviewed and committed.

UVSE adaptations are isolated and must retain the upstream notice.
No claims of Expo SDK 58 or native device compatibility are made until the
installed lockfile, typechecks, CI and device acceptance are green.
