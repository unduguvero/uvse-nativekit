# NativeKit Expo Showcase

Run from repository root: `corepack pnpm install && corepack pnpm build && corepack pnpm showcase`.

This is a development example for Android/iOS with compact and expanded window widths. Test packed-package installation separately; workspace source linkage alone is not a release gate.

The expanded gallery includes Advanced (searchable forms, virtualized table, modals, command palette, notification center), Journeys (approval, tour, resume, job progress), and Media (SVG charts and gradients). Test on device: `pnpm showcase`. See docs/advanced-components.md for limitations. For isolated packed consumer, run `pnpm pack:local && pnpm smoke:packed:android && pnpm smoke:packed:ios` from root; CI startup remains unverified.

The Identity & Files gallery exercises generic brand slots, typography, recovery code masking, optional/required consent, links, document/image selection UI, upload queue and download actions using illustrative local callbacks. No actual file transfer or recovery confirmation happens in the showcase.

Tree gallery: controlled nested single/multi selection, search, mixed states, disabled nodes and limits. Lottie/native focus/Ionicons are intentionally isolated in examples/native-integrations and cannot be validated in Expo Go.

New Patterns tab demonstrates all six uploaded SVG geometries with semantic/preset palettes, light/dark/system mode, opacity/intensity, gradients, surfaces, sections, edges and placeholders. Variants tab demonstrates Button/Card/TextField appearance contracts. Source implementation only—native screenshots and visual regression baselines have not been verified.

People & Theme gallery: switches system/light/dark mode and eight uploaded palettes, previews the recolorable UVSE SVG logo and subtle patterns, showcases button groups, AvatarGroup, searchable people selection, responsive widgets and WelcomeScreen. All people and KPI data are illustrative; no actual invitations, backend writes, or authentication occur.

The People & Theme gallery also previews invitation status, an invite form and a role editor using **local no-op/synthetic** callbacks, never real email or IAM changes.
