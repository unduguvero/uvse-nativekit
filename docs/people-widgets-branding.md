# NativeKit: palettes, brand, people, widgets and welcome UI

Status: **source implemented in a draft feature branch; not runtime/physical-device verified**.

## Uploaded reference assets and visual decisions

- `mobile.zip` contains **30 JPEG mobile UI references**, including minimalist login and account creation, welcome illustrations, people/member directories, avatar stacks, clustered action buttons, financial summary widgets, task cards, category selection, OTP/keypads, bottom confirmation sheets and bright/dark cards. References informed layout vocabulary only; external inspiration images are not copied or shipped as app artwork.
- `uvse.svg` is the supplied original UVSE logo. It contains two circle elements and two path elements, all with the original fill `#00ABE7`. `@uvse/nativekit-brand-uvse` preserves those shapes and lets semantic palette primary, foreground, white, black, original blue or an explicit hex color drive the runtime SVG. The generic core remains independent of UVSE branding.
- `palettes.css` contains eight numbered palettes, each with five base swatches and 11 shade stops (50,100,...,900,950): **40 base swatches and 440 shade values**. The source is a reference catalogue rather than valid standalone CSS (it contains Markdown headings and JSON records). Some variable names repeat, including Celadon in Palette 4 and Burgundy across palettes. We retain every original name and value under a scoped palette ID and swatch position, not as conflicting global CSS variables.

## Palette system

`NativeKitProvider` now accepts `mode="light" | "dark" | "system"` and `palette="default" | "palette-1" ... "palette-8"`.

`PaletteSelector` and `ThemeModeSelector` are controlled components; apps own persistence and optional account/tenant preference syncing. `useNativeKitMode` returns the resolved effective mode, `useThemePreference` returns the requested mode and `useNativeKitPalette` returns the selected palette.

All palette choices map to semantic theme roles (`primary`, `onPrimary`, `focus`, `secondary`, `inset`, `border`). Brand/media/pattern consumers inherit semantic tokens and automatically recolor when palette or mode changes. Status colors `success`, `warning`, `danger` remain independent of the branding palette so operational messages retain meaning. Contrast utilities choose white/black onPrimary according to actual luminance; a full text/icon/gradient contrast audit is still pending.

```tsx
const [mode,setMode]=React.useState<ThemePreference>("system");
const [palette,setPalette]=React.useState<PaletteSelection>("palette-3");

<NativeKitProvider mode={mode} palette={palette}>
  <BrandProvider identity={makeUVSEIdentity({tagline:"Work made simple"})}>
    <BrandHeader />
    <ThemeModeSelector value={mode} onChange={setMode} />
    <PaletteSelector value={palette} onChange={setPalette} />
    <PatternSurface pattern="topographic" palette="auto" intensity="ambient">
      <DashboardContent />
    </PatternSurface>
  </BrandProvider>
</NativeKitProvider>
```

`BrandProvider` adds `logoRenderer` to its existing image source slots; hosts can supply a tenant SVG logo independently from UVSE. Typography remains app-owned: register IBM Plex Sans, Inter and Fira Code font binaries in the Expo host and pass their family names through `overrides.typography`.

## Reusable UI added

| Component | Role | Notes |
| --- | --- | --- |
| ButtonGroup | Segmented exclusive / checkbox-style multi-selection | Controlled value(s), horizontal/vertical, semantic theme, size/density, disabled |
| ActionButtonGroup | Related commands | Loading, disabled and independently handled callbacks |
| Avatar | Image/initials with shape/status/tone/size | Additional online/away/busy/offline indicators; never derive actual presence |
| AvatarGroup | Overlapping stack and +N overflow | Optional person and overflow actions |
| PersonCard | Individual member row/card | Role label informational; no permissions granted |
| PeopleDirectory | Search and optional controlled selection | In-memory only; server paging and actual CRUD/IAM remain app/API owned |
| InvitePersonPanel | Email and role entry for app-owned invitation callback | Local email format checks only; backend performs actual validation and delivery |
| InvitationCard | Invite status, resend/revoke presentation | Actions only exposed when host supplies callbacks; backend decides eligibility |
| MemberRoleEditor | Role choice / save button | Host passes allowed roles; actual grants are server-authoritative |
| WelcomeScreen | Minimal/hero/split entry screen | App controls navigation, authentication, illustration and decorative backdrop |
| IntroHeader | Intro/account heading | Reusable visual, no business state |
| WidgetShell | Data presentation states | Ready/loading/empty/error plus optional action |
| WidgetGrid | Responsive grid | Measures available parent width; one/two/three columns by min child width |
| MetricWidget | Numeric KPI | Numeric styling and optional trend |
| QuickActionsWidget | Action list | Host callbacks, disabled state |
| PeopleWidget | Member overview | AvatarGroup + count |

## Accessibility and safety

- Support TalkBack/VoiceOver and screen reader descriptions, 44dp minimum interactive affordances and font scaling; acceptance remains pending.
- Role labels and member selection are presentation only. The API owns authorization, invitations, acceptance, grants, and audit records.
- Avoid storing sensitive member data or biometric authentication state inside NativeKit.
- Welcome/registration screens do not imply open self-registration; host apps decide which onboarding and invitation flows are available.
- Widgets must never invent server metrics or treat local estimates as confirmed stock/payments.
- Preferences are controlled and not saved by the kit. Apps decide per-company, per-device or per-user persistence.

## Remaining work

- Device build/TS/Metro/tarball verification, contrast (including large text and high contrast), dynamic type, RTL, tablet, landscape, keyboard interaction.
- Paged/server-controlled PeopleDirectory and member selection with debounced remote search.
- Role-assignment comparison, invitation status/history and conflict-aware person edit workflows as app-owned compositions; not in generic library core.
- Configurable dashboard widget ordering, drag/drop and persisted layout only after meaningful actual use cases.
- Original SVG shape rendering at several resolutions and palettes; ensure SVG source licensing and downstream distribution rights.
- Persisting selected mode/palette across sessions and synchronizing with UVSE app-level preferences.

The current Expo Showcase includes a **People & Theme** tab demonstrating the new components with synthetic data and local callbacks. `mobile.zip` references are inspirational and not screenshots of a running app.
