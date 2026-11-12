undefined
## Mobile reference-driven UI expansion
| Family | Public component/API | Status |
| --- | --- | --- |
| Theme | paletteCatalog, paletteIds, getPalette, resolvePaletteOverrides, contrastRatio, readableTextColor | S |
| Theme | NativeKitProvider palette/system mode, PaletteSelector, ThemeModeSelector, useNativeKitPalette/useThemePreference | S |
| Brand | BrandIdentity.logoRenderer callback (tenant SVG slot) | S |
| Optional brand | UVSESymbol, UVSELogoLockup, makeUVSEIdentity in @uvse/nativekit-brand-uvse | S |
| Actions | ButtonGroup (exclusive and multi) and ActionButtonGroup | S |
| Identity | Avatar shape, status and tone, AvatarGroup | S |
| People | PersonCard, PeopleDirectory, PersonDisplay | S |
| Entry screens | WelcomeScreen (minimal/hero/split), IntroHeader | S |
| Widgets | WidgetShell, WidgetGrid, MetricWidget, QuickActionsWidget, PeopleWidget | S |
| App-specific | Invitation CRUD, user role grants, member authorization and server-paged directory | P (host/API) |
| UX acceptance | Native/Metro, screen reader, screenshot/contrast and persisted mode/palette | P |

S = source exists, NOT compiled/device verified. All 30 uploaded JPG references are visual inspiration only; they are not bundled.

| People management | InvitePersonPanel, InvitationCard, MemberRoleEditor | S — source only; app owns authentication, authorization and delivery |
