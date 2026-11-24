# UVSE NativeKit

A Gluestack UI v5 source-first TypeScript design system for **Undugu Vero** Android, iOS and responsive tablet applications. Built on React Native and Expo. A production-style showcase demonstrates the components in a realistic community workspace, with **explicitly mock data and local-only interactions**.

> **Release status: pre-release migration branch.** Workspace builds, strict typechecks/tests, the SDK 58 lockfile check, and packed Android/iOS Expo exports pass. CI, final native APK/device checks and full visual/accessibility acceptance are still release gates. Do not tag or publish as production-ready until the gates in [STATUS.md](STATUS.md) are green.

## UVSE Refined palette (default)

NativeKit starts with **UVSE Refined**, a contrast-first semantic mapping
inspired by the reference screens: pale mint pages, white cards, dark green
featured surfaces, and restrained gold highlights. Dark mode uses distinct
forest-green layers and clear foreground/muted text.

The exact 24 primitive UVSE colors originally copied from
[`uvse-design-tokens`](https://github.com/miannilisso/uvse-design-tokens/blob/main/src/palette.json)
are still available through `uvseBrandColors`. The refined UI shades are
**derived semantic choices**, not changes to the upstream source palette.

**Classic Blue** preserves the earlier blue showroom appearance, and all eight
numbered palettes remain unchanged. `palette="default"` is still an alias
for `"uvse"`. Runtime switching uses NativeKitUIProvider and NativeWind
`vars()`; `accent/onAccent` is a separate semantic highlight pair.
Showcase fonts remain IBM Plex Sans / Inter / Fira Code.

See [UVSE Refined palette specification](docs/UVSE-REFINED-PALETTE.md)
for exact light/dark colors, contrast requirements and Android visual QA.

## Package inventory

| Package | Purpose |
| --- | --- |
| `@uvse/nativekit` | 38 Gluestack v5 UI families, NativeWind v5 and Tailwind v4 theme, responsive layout, forms, data, navigation and feedback |
| `@uvse/nativekit-workflows` | Generic wizard and workflow utilities |
| `@uvse/nativekit-charts` | SVG metrics and accessible chart primitives |
| `@uvse/nativekit-icons` | Optional icon adapters |
| `@uvse/nativekit-files` | Generic file picker, queue and progress UI |
| `@uvse/nativekit-tree` | Searchable hierarchical selection |
| `@uvse/nativekit-motion` | Optional Lottie and reduced-motion fallbacks |
| `@uvse/nativekit-a11y` | Optional native accessibility integrations |
| `@uvse/nativekit-patterns` | Token-driven vector patterns |
| `@uvse/nativekit-brand-uvse` | Original optional UVSE vector identity |

The core package is now versioned **0.2.0-alpha.8**. The UVSE mobile workspace
consumes it as an immutable local archive for ongoing migration and verification;
production use is not approved, so breaking changes remain possible.

NativeWind 5.0.0-rc.1 and react-native-css 3.1.0-rc.1 are **exact, paired
prerelease dependencies**; the production readiness of this combination with
Expo SDK 58 is **not yet verified**.

See [Gluestack and NativeWind integration](docs/GLUESTACK-NATIVEWIND-V5.md)
for package subpath imports, CSS entrypoints, the unified
`NativeKitUIProvider`, third-party license requirements, and acceptance
commands. The Expo showcase now imports its composable controls directly
from the reusable library, not a separate local copy.

The **generic packages must not embed** financial policies, organization access rules, credentials, API endpoints, Mpesa logic, approval decisions, or real notifications. UVSE apps and `uvse-api` own those responsibilities.

## Technology baseline (2026-11-12)

- Node.js 24, Corepack, pnpm 12.9.1 and TypeScript.
- Expo SDK 58, React Native 0.88.1, React 19.3.0.
- Expo-managed: SVG 15.16.0, Safe Area ~5.11.1, Reanimated 4.7.1, Worklets ~0.13, System UI ~58.0.7.
- NativeWind v5 RC1 and Tailwind CSS v4 are required by the Gluestack-powered core component layer; web hosts import `styles.css`, and native hosts add `styles.native.css` to remove browser-only utility candidates.
- Six hundred or more components are **not** claimed. Review `docs/component-catalog.md` and `STATUS.md` for the source inventory and verification gaps.

## Quick start

```bash
git clone git@github.com:miannilisso/uvse-nativekit.git
cd uvse-nativekit
git switch feat/uvse-nativekit-foundation-20261112
corepack enable
corepack pnpm install --no-frozen-lockfile
corepack pnpm install --lockfile-only
# The SDK 58 lockfile is checked in; CI and clean consumers use frozen installs.
corepack pnpm icons:generate
corepack pnpm build
corepack pnpm typecheck
corepack pnpm test
corepack pnpm --filter @uvse/nativekit-showcase typecheck
corepack pnpm --filter @uvse/nativekit-native-integrations typecheck
corepack pnpm --filter @uvse/nativekit-showcase exec expo install --check
corepack pnpm showcase
```

`pnpm-lock.yaml` now matches the SDK 58 manifests, and `expo install --check`
passes. Keep CI installs frozen and rerun the Expo check when native package
versions change. The GitHub Action intentionally uses `--frozen-lockfile`.

For the Samsung device:

```bash
adb devices -l
corepack pnpm icons:generate
corepack pnpm --filter @uvse/nativekit-showcase android
```

The default Expo showcase is safe for Expo Go where supported. `examples/native-integrations` uses additional native modules and must be evaluated in a development build.

## Showcase navigation

- **Phone**: safe-area-aware bottom navigation for Overview, Communities, Wallets, Inbox and Library; appearance is available from the avatar.
- **Tablet/expanded**: persistent navigation sidebar, member directory, spacious metric tiles and split dashboard sections.
- Component library: Essentials, People & Theme, Advanced, Workflows, Identity & Files, Patterns, Variants, Trees and Graphics.
- Mock approvals and transfers never mutate a backend. Review status is local-only and labeled as such.

## Release path

Read [UVSE implementation and validation](docs/UVSE-IMPLEMENTATION.md), [status](STATUS.md), [architecture](docs/architecture.md), [distribution](docs/distribution.md), and [agent contract](AGENTS.md). Use `pnpm pack:local` and SHA256 checksums for offline consumer integration until a private registry is configured.

## Source provenance and license

Independent port of the generic library foundation from private `miannilisso/mianni-nativekit` at `4491466741ebf7d33b6d30d9fcbfc1c241a463b9` (2026-11-12). The port transfers 219 UTF-8 files; generated Android artifacts, bundled debug signing material, and Mianni launcher bitmap assets were deliberately excluded. UVSE branding is original and built by script.

Internal development; `UNLICENSED`. Review third-party licenses before publishing.

## Component foundation update

The shared library now includes Gluestack source-first Button, Box, Card, Input, Checkbox, Switch, Avatar, Badge, Progress, Tabs, Accordion, Modal, Actionsheet, Popover, Skeleton, Drawer, Radio, Select, Toast, layout and other primitive families. Composed NativeKit components and the responsive showcase use those packaged primitives.

To consume, use `@uvse/nativekit/ui/button` and similar subpaths, wrap the app in `NativeKitUIProvider`, and import `@uvse/nativekit/styles.css` from the app's Tailwind v4 entry stylesheet. See the integration guide for the exact required imports and build gates.

## Supporting package migration

All nine supporting packages have been aligned with the Gluestack-backed core. Workflows, files and tree selectors now use Gluestack layout primitives; the tree selector also uses controlled Gluestack Checkbox. SVG, brand, chart, Lottie and accessibility components now use shared Box surfaces and semantic tokens while retaining their specialized engines. Both Expo examples import the same core CSS. See [extension migration](docs/EXTENSION-MIGRATION.md).

## Architecture and component organization

The core has three cooperating layers: `ui/` owns Gluestack source-first
primitives, `components/` owns higher-level NativeKit compositions, and
`theme/`, `providers/` and `utils/` supply tokens, runtime context and pure
helpers. Compositions can depend on primitives; primitives never depend on
compositions. Theme contracts are consumed by both layers without importing
either layer back into the theme.

```text
Application / Expo Consumer
          |
          v
NativeKit Compositions  <---- NativeKitUIProvider / semantic theme
          |                             |
          v                             v
Gluestack UI Primitives  <-------- Theme tokens / variants
          |
          v
React Native / NativeWind
```

`NativeKitUIProvider` initializes the NativeKit theme, Gluestack overlay
contexts and feedback provider. Web hosts import `@uvse/nativekit/styles.css`;
native hosts also import `@uvse/nativekit/styles.native.css` and exclude the
remaining `cursor-pointer` candidate in the root stylesheet. The provider does
not replace the host's stylesheet or safe-area setup. Optional packages extend core for specialized
charts, files, icons, motion, trees, patterns, native accessibility, workflows
or UVSE branding, without moving those dependencies into core.

Public package paths are declared in `packages/nativekit/package.json`.
Import a family from `@uvse/nativekit/ui/<family>`, a composition from
`@uvse/nativekit/components/<category>`, or supporting APIs from
`@uvse/nativekit/providers`, `/theme` and `/utils`. The root `@uvse/nativekit`
entry remains a convenience barrel. Consumers must not import `src/` or other
private implementation paths.

### Which component should I use?

| Requirement | Recommended choice |
| --- | --- |
| Standard form submission | `Button` from `@uvse/nativekit/components/buttons` |
| Custom primitive button layout | `Button`, `ButtonText`, `ButtonIcon` from `@uvse/nativekit/ui/button` |
| Icon-only action | `IconButton` from `@uvse/nativekit/components/buttons` |
| Single-choice or multiple-choice group | Controlled `ToggleGroup` from `@uvse/nativekit/components/buttons` |
| Several independent commands | `ActionGroup` from `@uvse/nativekit/components/buttons` |
| Password entry | `PasswordField` from `@uvse/nativekit/components/inputs` |
| Authenticator code entry | `TOTPInput` from `@uvse/nativekit/components/inputs` |
| Searchable choice list | `SelectField` or `MultiSelectField` from `@uvse/nativekit/components/inputs` |
| Simple layout container | `Box` from `@uvse/nativekit/ui/box` |
| Branded or elevated container | `Surface` or `Card` from `@uvse/nativekit/components/layouts` |
| Large, paginated data | `VirtualizedDataTable` from `@uvse/nativekit/components/data-display` |
| User feedback | `ToastProvider`/`useToast`, `Banner` or `InlineAlert` from `@uvse/nativekit/components/feedback` |
| Confirmation before destructive action | `Dialog` from `@uvse/nativekit/components/overlays` with `variant="destructive"` |

Decision sequence: first use a NativeKit composition if it fits. Use a public
Gluestack primitive when you need finer structural or styling control. Use an
optional package for specialized rendering or native integration. Keep API
calls, payment, authorization, consent evidence and business workflow behavior
in the host application/backend.

Do not rebuild an existing Button, input, modal or card from `Pressable` and
`View` just to alter a small visual detail: use the composition's props or the
public primitive. Use raw React Native elements when there is no equivalent
component responsibility in the inventory, not as a second implementation of
an existing control. `ToggleGroup` models selection; `ActionGroup` models
commands and must not imply a selected state.

### Common patterns

Initialize the system once in the Expo root and load the package stylesheet:

```tsx
// App root
import "./global.css";
import { NativeKitUIProvider } from "@uvse/nativekit/providers";

export function App() {
  return <NativeKitUIProvider mode="system"><Screen /></NativeKitUIProvider>;
}
```

```css
/* global.css */
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css";
@import "nativewind/theme";
@import "@uvse/nativekit/styles.css";
```

Use the standardized button or the primitive's compound API when custom
structure is needed:

```tsx
import { Button, IconButton } from "@uvse/nativekit/components/buttons";
import { Button as PrimitiveButton, ButtonText } from "@uvse/nativekit/ui/button";

<Button loading={saving} onPress={submit}>Save</Button>
<IconButton accessibilityLabel="Close" icon={<CloseIcon />} onPress={close} />
<PrimitiveButton><ButtonText>Continue</ButtonText></PrimitiveButton>
```

Selection and commands have distinct controlled APIs:

```tsx
import { ActionGroup, ToggleGroup } from "@uvse/nativekit/components/buttons";

<ToggleGroup label="View" value={view} onChange={setView}
  items={[{ id: "list", label: "List" }, { id: "grid", label: "Grid" }]} />
<ToggleGroup label="Filters" multiple values={filters} onValuesChange={setFilters}
  items={[{ id: "open", label: "Open" }, { id: "closed", label: "Closed" }]} />
<ActionGroup actions={[{ id: "export", label: "Export", onPress: exportData }]} />
```

Fields expose native input props alongside labeled validation and controlled
values. Password and one-time codes should remain in local component state only;
NativeKit does not log or persist these values:

```tsx
import { TOTPInput, PasswordField, TextField } from "@uvse/nativekit/components/inputs";

<TextField label="Email" value={email} onChangeText={setEmail}
  keyboardType="email-address" error={emailError} />
<PasswordField label="Password" value={password} onChangeText={setPassword} />
<TOTPInput label="Authenticator code" value={code} onChange={setCode} length={6} />
```

Build a surface using the composition or the primitive:

```tsx
import { Card, Surface } from "@uvse/nativekit/components/layouts";
import { Box } from "@uvse/nativekit/ui/box";

<Card variant="raised"><Text>Grouped content</Text></Card>
<Surface level="inset"><Box className="p-3"><Text>Custom structure</Text></Box></Surface>
```

For overlays, keep confirmation callbacks app-owned; a callback is not server
confirmation:

```tsx
import { Dialog } from "@uvse/nativekit/components/overlays";

<Dialog visible={open} title="Remove item?" variant="destructive"
  onClose={() => setOpen(false)} onConfirm={requestRemoval} />
```

Responsive navigation is controlled by the app's active route:

```tsx
import { NavigationBar } from "@uvse/nativekit/components/navigation";

<NavigationBar value={route} onChange={setRoute} items={[
  { key: "home", label: "Home" }, { key: "settings", label: "Settings" },
]} />
```

Feedback and virtualized data examples:

```tsx
import { Button } from "@uvse/nativekit/components/buttons";
import { ToastProvider, useToast } from "@uvse/nativekit/components/feedback";
import { VirtualizedDataTable } from "@uvse/nativekit/components/data-display";

function SaveAction() {
  const toast = useToast();
  return <Button onPress={() => toast.notify({
    tone: "success", title: "Saved", message: "Your changes were saved.",
  })}>Save</Button>;
}

<ToastProvider><SaveAction /></ToastProvider>
<VirtualizedDataTable rows={rows} columns={columns}
  keyExtractor={(row) => row.id} searchableText={(row) => row.name} />
```

Add a new composition under the nearest `components/` responsibility folder,
build it from `ui/` primitives, keep host-owned behavior in callbacks, export
it through that folder's `index.ts`, and update its tests and examples. Add
cross-cutting semantic values to `theme/` only when needed. Never import a
composition back into a primitive or use a category barrel internally if
that would create a dependency cycle. Run
`pnpm verify:component-inventory` after changing public component exports.

## Complete source component inventory

The following registries are generated from the current `packages/nativekit/src`
family entries, component category modules, provider/theme/utility barrels and
the nine optional package manifests. They list source/API availability, not
claims of device or packed-consumer acceptance.

<!-- nativekit-component-inventory:start -->

## Foundational UI primitives

These are source-first Gluestack primitives. Import compound members from the listed family entrypoint; NativeKit compositions are shown where available.

| Family and exports | Category | Description | Public import | Variant axes | State model | Composition | Status | Source files |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **accordion** | Disclosure | Accessible collapsible disclosure content. Compound exports: Accordion, AccordionContent, AccordionContentText, AccordionHeader, AccordionIcon, AccordionItem, AccordionTitleText, AccordionTrigger. | `@uvse/nativekit/ui/accordion` | None declared | Controlled values/callbacks where provided; inspect family props for default values. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | AccordionAnimatedHeight.tsx, AccordionAnimatedIcon.tsx, animation-config.ts, index.tsx |
| **actionsheet** | Overlays | Bottom-sheet overlay with items and virtualized list options. Compound exports: UIActionsheet, Actionsheet, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicator, ActionsheetDragIndicatorWrapper, ActionsheetFlatList, ActionsheetIcon, ActionsheetItem, ActionsheetItemText, ActionsheetScrollView, ActionsheetSectionHeaderText, ActionsheetSectionList, ActionsheetVirtualizedList. | `@uvse/nativekit/ui/actionsheet` | bold, highlight, isTruncated, italic, strikeThrough, sub, underline | Controlled values/callbacks where provided; inspect family props for default values. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **alert** | Feedback | Inline alert container, icon and text. Compound exports: UIAlert, Alert, AlertIcon, AlertText. | `@uvse/nativekit/ui/alert` | variant | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **alert-dialog** | Feedback | Modal confirmation and alert dialog primitives. Compound exports: AlertDialog, AlertDialogBackdrop, AlertDialogBody, AlertDialogCloseButton, AlertDialogContent, AlertDialogFooter, AlertDialogHeader. | `@uvse/nativekit/ui/alert-dialog` | None declared | Controlled values/callbacks where provided; inspect family props for default values. | Dialog | Available in source; build and device validation are tracked separately. | index.tsx |
| **avatar** | People | Avatar image, fallback, badge and group primitives. Compound exports: Avatar, AvatarBadge, AvatarFallback, AvatarFallbackText, AvatarGroup, AvatarImage. | `@uvse/nativekit/ui/avatar` | size | Stateless presentation. | NativeKit Avatar and PersonCard | Available in source; build and device validation are tracked separately. | index.tsx |
| **badge** | Feedback | Compact status and category labels. Compound exports: Badge, BadgeIcon, BadgeText. | `@uvse/nativekit/ui/badge` | variant | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **box** | Layout | Generic styled view container. Compound exports: Box. | `@uvse/nativekit/ui/box` | None declared | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx, styles.tsx |
| **button** | Buttons | Primitive Button, ButtonText, ButtonIcon, ButtonSpinner and ButtonGroup. Compound exports: Button, ButtonGroup, ButtonIcon, ButtonSpinner, ButtonText. | `@uvse/nativekit/ui/button` | flexDirection, isAttached, size, space, variant | Controlled values/callbacks where provided; inspect family props for default values. | NativeKit Button and IconButton | Available in source; build and device validation are tracked separately. | index.tsx |
| **card** | Layout | Styled content surface. Compound exports: Card. | `@uvse/nativekit/ui/card` | size | Stateless presentation. | NativeKit Card and Surface | Available in source; build and device validation are tracked separately. | index.tsx, styles.tsx |
| **center** | Layout | Centered layout container. Compound exports: Center. | `@uvse/nativekit/ui/center` | None declared | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx, styles.tsx |
| **checkbox** | Forms | Checkbox, group, indicator, icon and label. Compound exports: Checkbox, CheckboxGroup, CheckboxIcon, CheckboxIndicator, CheckboxLabel. | `@uvse/nativekit/ui/checkbox` | None declared | Controlled values/callbacks where provided; inspect family props for default values. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **divider** | Layout | Semantic separator. Compound exports: Divider. | `@uvse/nativekit/ui/divider` | orientation | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **drawer** | Overlays | Edge-anchored modal panel. Compound exports: Drawer, DrawerBackdrop, DrawerBody, DrawerCloseButton, DrawerContent, DrawerFooter, DrawerHeader. | `@uvse/nativekit/ui/drawer` | anchor, size | Controlled values/callbacks where provided; inspect family props for default values. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **fab** | Buttons | Floating action button. Compound exports: Fab, FabIcon, FabLabel. | `@uvse/nativekit/ui/fab` | bold, highlight, isTruncated, italic, placement, size, strikeThrough, sub, underline | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **flat-list** | Data display | FlatList wrapper with NativeWind class mapping. Compound exports: FlatList, RNFlatList. | `@uvse/nativekit/ui/flat-list` | None declared | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **form-control** | Forms | Label, helper and validation primitives. Compound exports: UIFormControl, FormControl, FormControlError, FormControlErrorText, FormControlErrorIcon, FormControlLabel, FormControlLabelText, FormControlLabelAstrick, FormControlHelper, FormControlHelperText. | `@uvse/nativekit/ui/form-control` | bold, highlight, isTruncated, italic, strikeThrough, sub, underline | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **gluestack-ui-provider** | Providers | Gluestack theme and overlay context provider. Compound exports: GluestackUIProvider. | `@uvse/nativekit/ui/gluestack-ui-provider` | None declared | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **grid** | Layout | Grid and grid-item layout primitives. Compound exports: Grid, GridItem. | `@uvse/nativekit/ui/grid` | None declared | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx, styles.tsx |
| **hstack** | Layout | Horizontal stack layout. Compound exports: HStack. | `@uvse/nativekit/ui/hstack` | reversed, space | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx, styles.tsx |
| **image** | Media | Styled image primitive. Compound exports: Image. | `@uvse/nativekit/ui/image` | size | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **input** | Forms | Input, field, icon and slot primitives. Compound exports: Input, InputField, InputIcon, InputSlot. | `@uvse/nativekit/ui/input` | None declared | Controlled values/callbacks where provided; inspect family props for default values. | TextField, PasswordField and TOTPInput | Available in source; build and device validation are tracked separately. | index.tsx |
| **link** | Navigation | Link and link-text primitives. Compound exports: UILink, Link, LinkText. | `@uvse/nativekit/ui/link` | bold, highlight, isTruncated, italic, size, strikeThrough, sub, underline | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **menu** | Overlays | Accessible menu, items, labels and separators. Compound exports: UIMenu, Menu, MenuItem, MenuItemLabel, MenuSeparator. | `@uvse/nativekit/ui/menu` | bold, highlight, isTruncated, italic, strikeThrough, sub, underline | Controlled values/callbacks where provided; inspect family props for default values. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **modal** | Overlays | Base modal and composable content regions. Compound exports: Modal, ModalBackdrop, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader. | `@uvse/nativekit/ui/modal` | size | Controlled values/callbacks where provided; inspect family props for default values. | Dialog and BottomSheet | Available in source; build and device validation are tracked separately. | index.tsx |
| **popover** | Overlays | Anchored popover and content regions. Compound exports: Popover, PopoverArrow, PopoverBackdrop, PopoverBody, PopoverCloseButton, PopoverContent, PopoverFooter, PopoverHeader. | `@uvse/nativekit/ui/popover` | placement | Controlled values/callbacks where provided; inspect family props for default values. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **portal** | Overlays | Portal host for overlays. Compound exports: Portal. | `@uvse/nativekit/ui/portal` | None declared | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **progress** | Feedback | Progress root and filled track. Compound exports: UIProgress, Progress, ProgressFilledTrack. | `@uvse/nativekit/ui/progress` | orientation | Controlled values/callbacks where provided; inspect family props for default values. | ProgressBar and AnimatedProgressBar | Available in source; build and device validation are tracked separately. | index.tsx |
| **radio** | Forms | Radio group, options, indicators, icons and labels. Compound exports: Radio, RadioGroup, RadioIcon, RadioIndicator, RadioLabel. | `@uvse/nativekit/ui/radio` | size | Controlled values/callbacks where provided; inspect family props for default values. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **select** | Forms | Select trigger, input, options and sheet-backed list. Compound exports: Select, SelectTrigger, SelectInput, SelectIcon, SelectPortal, SelectBackdrop, SelectContent, SelectDragIndicator, SelectDragIndicatorWrapper, SelectItem, SelectScrollView, SelectVirtualizedList, SelectFlatList, SelectSectionList, SelectSectionHeaderText. | `@uvse/nativekit/ui/select` | bold, highlight, isTruncated, italic, size, strikeThrough, sub, underline, variant | Controlled values/callbacks where provided; inspect family props for default values. | SelectField and MultiSelectField | Available in source; build and device validation are tracked separately. | index.tsx, select-actionsheet.tsx |
| **skeleton** | Feedback | Skeleton block and text placeholders. Compound exports: Skeleton, SkeletonText. | `@uvse/nativekit/ui/skeleton` | gap, speed, variant | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx, styles.tsx |
| **slider** | Forms | Slider root, track, fill and thumb. Compound exports: UISlider, Slider, SliderFilledTrack, SliderThumb, SliderTrack. | `@uvse/nativekit/ui/slider` | isReversed, orientation | Controlled values/callbacks where provided; inspect family props for default values. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **spinner** | Feedback | Activity indicator primitive. Compound exports: Spinner. | `@uvse/nativekit/ui/spinner` | None declared | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **switch** | Forms | Toggle switch primitive. Compound exports: Switch. | `@uvse/nativekit/ui/switch` | size | Controlled values/callbacks where provided; inspect family props for default values. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **tabs** | Navigation | Tabs root, list, triggers, content and indicator. Compound exports: Tabs, TabsList, TabsTrigger, TabsContent, TabsContentWrapper, TabsTriggerText, TabsTriggerIcon, TabsIndicator. | `@uvse/nativekit/ui/tabs` | orientation | Controlled values/callbacks where provided; inspect family props for default values. | Tabs, NavigationBar and AnimatedTabs | Available in source; build and device validation are tracked separately. | TabsAnimatedIndicator.tsx, animation-config.ts, index.tsx |
| **text** | Typography | Styled text primitive. Compound exports: Text. | `@uvse/nativekit/ui/text` | bold, highlight, isTruncated, italic, size, strikeThrough, sub, underline | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx, styles.tsx |
| **textarea** | Forms | Textarea and input primitives. Compound exports: Textarea, TextareaInput. | `@uvse/nativekit/ui/textarea` | size, variant | Controlled values/callbacks where provided; inspect family props for default values. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **toast** | Feedback | Toast message, title and description. Compound exports: Toast, ToastDescription, ToastTitle. | `@uvse/nativekit/ui/toast` | action, bold, isTruncated, size, strikeThrough, underline, variant | Controlled values/callbacks where provided; inspect family props for default values. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx |
| **vstack** | Layout | Vertical stack layout. Compound exports: VStack. | `@uvse/nativekit/ui/vstack` | reversed, space | Stateless presentation. | Use this primitive to build a focused composition. | Available in source; build and device validation are tracked separately. | index.tsx, styles.tsx |

## NativeKit composed components

Compositions live above the primitive layer and are grouped by responsibility. Exact public props are exported as TypeScript declarations from each category subpath.

| Component | Category | Responsibility | Public import | Primitive dependencies | Primary props/capabilities | Recommended use | Restrictions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **ActionGroup** | Buttons | Presents related independent action buttons with separate callbacks. | `@uvse/nativekit/components/buttons` | Box | actions, alignment, size, wrap | Offer related commands without implying a selected option. | No backend action or authorization is implied. |
| **Button** | Buttons | Theme-aware action button with standardized variants, density, shape and loading state. | `@uvse/nativekit/components/buttons` | Button, ButtonSpinner, ButtonText | children, variant, size, tone, density, shape, loading, leading, trailing, fullWidth, style | Submit a form or request a host-owned action. | No backend action or authorization is implied. |
| **FloatingActionMenu** | Buttons | Floating Action Menu component. | `@uvse/nativekit/components/buttons` | No direct Gluestack family import. | accessibilityLabel, actions, disabled, icon, title | Use for floating action menu component. | No backend action or authorization is implied. |
| **FloatingActionMenuAction** | Buttons | Floating Action Menu Action component. | `@uvse/nativekit/components/buttons` | No direct Gluestack family import. | See the exported TypeScript props. | Use for floating action menu action component. | No backend action or authorization is implied. |
| **IconButton** | Buttons | Compact action button that requires an accessible label for its icon. | `@uvse/nativekit/components/buttons` | No direct Gluestack family import. | icon, accessibilityLabel | Expose a single icon-only command accessibly. | No backend action or authorization is implied. |
| **ToggleGroup** | Buttons | Controlled accessible selector for mutually exclusive or multiple related values. | `@uvse/nativekit/components/buttons` | Box | label, items, size, density, orientation, variant, fullWidth, disabled, style, multiple, value, onChange, values, onValuesChange | Let users select one or several related options. | No backend action or authorization is implied. |
| **DescriptionList** | Data display | Description List component. | `@uvse/nativekit/components/data-display` | No direct Gluestack family import. | items | Use for description list component. | No backend action or authorization is implied. |
| **ListItem** | Data display | List Item component. | `@uvse/nativekit/components/data-display` | No direct Gluestack family import. | title, subtitle, leading, trailing, onPress, disabled | Use for list item component. | No backend action or authorization is implied. |
| **MasterDetail** | Data display | Master Detail component. | `@uvse/nativekit/components/data-display` | No direct Gluestack family import. | items, selected, onSelect, renderListItem, renderDetail, listTitle, inline | Use for master detail component. | No backend action or authorization is implied. |
| **MetricCard** | Data display | Metric Card component. | `@uvse/nativekit/components/data-display` | No direct Gluestack family import. | label, value, helper, trend, icon | Use for metric card component. | No backend action or authorization is implied. |
| **ProgressBar** | Data display | Progress Bar component. | `@uvse/nativekit/components/data-display` | Progress, ProgressFilledTrack | value, max, label, showValue, size, tone, shape, trackColor | Use for progress bar component. | No backend action or authorization is implied. |
| **StatusBadge** | Data display | Status Badge component. | `@uvse/nativekit/components/data-display` | Badge, BadgeText | label, tone, variant, size, shape, density, showDot, leading, trailing | Use for status badge component. | No backend action or authorization is implied. |
| **Timeline** | Data display | Timeline component. | `@uvse/nativekit/components/data-display` | No direct Gluestack family import. | events | Use for timeline component. | No backend action or authorization is implied. |
| **VirtualizedDataTable** | Data display | FlatList-backed table with local search, sorting, selection and pagination. | `@uvse/nativekit/components/data-display` | No direct Gluestack family import. | rows, columns, keyExtractor, pageSize, selectedKeys, onSelectionChange, onRowPress, searchableText, emptyMessage, loading, inline | Display a large local dataset; pass server-filtered pages for remote data. | Remote paging and authoritative data remain host/backend responsibilities. |
| **Banner** | Feedback | Banner component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | tone, title, message, actionLabel, onAction, onDismiss | Use for banner component. | No backend action or authorization is implied. |
| **ChartSkeleton** | Feedback | Chart Skeleton component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for chart skeleton component. | No backend action or authorization is implied. |
| **EmptyCard** | Feedback | Empty Card component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for empty card component. | No backend action or authorization is implied. |
| **EmptyScreen** | Feedback | Empty Screen component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for empty screen component. | No backend action or authorization is implied. |
| **ErrorBoundary** | Feedback | Error Boundary component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for error boundary component. | No backend action or authorization is implied. |
| **ErrorCard** | Feedback | Error Card component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for error card component. | No backend action or authorization is implied. |
| **ErrorScreen** | Feedback | Error Screen component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for error screen component. | No backend action or authorization is implied. |
| **FormSkeleton** | Feedback | Form Skeleton component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | fields | Use for form skeleton component. | No backend action or authorization is implied. |
| **InlineAlert** | Feedback | Inline Alert component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for inline alert component. | No backend action or authorization is implied. |
| **ListSkeleton** | Feedback | List Skeleton component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | rows | Use for list skeleton component. | No backend action or authorization is implied. |
| **LoadingCard** | Feedback | Loading Card component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for loading card component. | No backend action or authorization is implied. |
| **LoadingIndicator** | Feedback | Loading Indicator component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | label | Use for loading indicator component. | No backend action or authorization is implied. |
| **LoadingScreen** | Feedback | Loading Screen component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for loading screen component. | No backend action or authorization is implied. |
| **MaintenanceScreen** | Feedback | Maintenance Screen component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for maintenance screen component. | No backend action or authorization is implied. |
| **NotificationCenter** | Feedback | Notification Center component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | notifications, onOpen, onMarkRead, emptyText, inline | Use for notification center component. | No backend action or authorization is implied. |
| **OfflineScreen** | Feedback | Offline Screen component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for offline screen component. | No backend action or authorization is implied. |
| **PartialSuccessScreen** | Feedback | Partial Success Screen component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for partial success screen component. | No backend action or authorization is implied. |
| **SessionExpiredScreen** | Feedback | Session Expired Screen component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for session expired screen component. | No backend action or authorization is implied. |
| **Snackbar** | Feedback | Snackbar component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | message, actionLabel, onAction, onDismiss | Use for snackbar component. | No backend action or authorization is implied. |
| **StateCard** | Feedback | State Card component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | state | Use for state card component. | No backend action or authorization is implied. |
| **StateView** | Feedback | State View component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | state, title, message, actionLabel, onAction, illustration, fullScreen, style | Use for state view component. | No backend action or authorization is implied. |
| **SuccessCard** | Feedback | Success Card component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for success card component. | No backend action or authorization is implied. |
| **SuccessScreen** | Feedback | Success Screen component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for success screen component. | No backend action or authorization is implied. |
| **TableSkeleton** | Feedback | Table Skeleton component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | rows, columns | Use for table skeleton component. | No backend action or authorization is implied. |
| **ToastProvider** | Feedback | Toast Provider component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | children, maxVisible, topInset, bottomInset, placement | Use for toast provider component. | No backend action or authorization is implied. |
| **UnauthorizedScreen** | Feedback | Unauthorized Screen component. | `@uvse/nativekit/components/feedback` | No direct Gluestack family import. | See the exported TypeScript props. | Use for unauthorized screen component. | No backend action or authorization is implied. |
| **CodeVerificationCard** | Identity | Code Verification Card component. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | title, description, value, onChange, length, error, busy, onVerify | Use for code verification card component. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **ConsentCheckbox** | Identity | Consent Checkbox component. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | choice, checked, onChange, onViewPolicy, error, disabled | Use for consent checkbox component. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **ConsentGroup** | Identity | Consent Group component. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | choices, selection, onSelectionChange, onViewPolicy, showErrors, disabled | Use for consent group component. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **ConsentReviewCard** | Identity | Consent Review Card component. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | choices, selection | Use for consent review card component. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **CopyableLink** | Identity | Copyable Link component. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | label, value, onCopy | Use for copyable link component. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **DeepLink** | Identity | Internal destinations are intentionally handled by the consuming router. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | label, destination, onNavigate | Use for internal destinations are intentionally handled by the consuming router. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **ExternalLink** | Identity | Optional default browser opener. Never opens non-http(s) URIs. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | label, url, onError, onOpen | Use for optional default browser opener. never opens non-http(s) uris. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **Link** | Identity | Link component. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | label, onPress, disabled, accessibilityHint, external | Use for link component. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **LinkPreview** | Identity | LinkPreview is metadata-only. Never fetches or executes remote content. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | title, description, url, onOpen | Use for linkpreview is metadata-only. never fetches or executes remote content. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **PrivacyPolicyAcceptance** | Identity | Privacy Policy Acceptance component. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | policyVersion, policyUrl, accepted, onAcceptedChange, onOpenPolicy, error | Use for privacy policy acceptance component. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **RecoveryCodeBackup** | Identity | Recovery Code Backup component. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | codes, revealed, onRevealRequest, onHide, onCopyAll, onSaveSecurely, acknowledged, onAcknowledgedChange | Use for recovery code backup component. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **RecoveryCodeGrid** | Identity | Recovery Code Grid component. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | codes, revealed, onRevealRequest, onHide, onCopyAll, onSaveSecurely | Use for recovery code grid component. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **RecoveryCodeInput** | Identity | Controlled input; never normalizes, persists or logs secrets. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | value, onChangeText, label, error, disabled, placeholder | Use for controlled input; never normalizes, persists or logs secrets. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **SecureCodeDisplay** | Identity | Secure Code Display component. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | value, revealed, label, onCopy, disabled | Use for secure code display component. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **TermsAcceptance** | Identity | Terms Acceptance component. | `@uvse/nativekit/components/identity` | No direct Gluestack family import. | termsVersion, termsUrl, accepted, onAcceptedChange, onOpenTerms, error | Use for terms acceptance component. | No secrets or consent evidence are persisted; the host supplies secure adapters. |
| **CheckboxField** | Inputs | Checkbox Field component. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | label, description, checked, onChange, disabled | Use for checkbox field component. | The host validates and submits application data. |
| **CurrencyField** | Inputs | Monetary values remain decimal strings; the host determines currency rounding/settlement. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | currency | Use for monetary values remain decimal strings; the host determines currency rounding/settlement. | The host validates and submits application data. |
| **DatePickerField** | Inputs | Platform picker UI is injected by consumer; no hard Expo dependency. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | label, value, onChange, onOpen, error, minimum, maximum | Use for platform picker ui is injected by consumer; no hard expo dependency. | The host validates and submits application data. |
| **MultiSelectField** | Inputs | Controlled searchable multi-choice field with optional selection limit. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | label, options, values, onChange, placeholder, disabled, maxSelected, error | Choose several options from a list. | The host validates and submits application data. |
| **NumberField** | Inputs | Number Field component. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | label, value, onChange, precision, allowNegative, error | Use for number field component. | The host validates and submits application data. |
| **OTPInput** | Inputs | Compatibility alias for TOTPInput. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | See the exported TypeScript props. | Use TOTPInput for new code-entry fields. | Treat codes as secrets; the host authenticates them and owns secure submission. |
| **PasswordField** | Inputs | Labeled password input with a show/hide control. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | See the exported TypeScript props. | Collect a password in transient UI state. | Never log or send password values to analytics; the host owns secure authentication. |
| **RadioGroup** | Inputs | Radio Group component. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | label, options, value, onChange | Use for radio group component. | The host validates and submits application data. |
| **SegmentedControl** | Inputs | Segmented Control component. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | options, value, onChange | Use for segmented control component. | The host validates and submits application data. |
| **SelectField** | Inputs | Controlled searchable single-choice field presented in a sheet. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | label, options, value, onChange, placeholder, searchable, clearable, disabled, error | Choose one option from a short or long list. | The host validates and submits application data. |
| **SwitchField** | Inputs | Switch Field component. | `@uvse/nativekit/components/inputs` | Switch | label, description, value, onValueChange, disabled | Use for switch field component. | The host validates and submits application data. |
| **TextField** | Inputs | Labeled native text input with hints, validation, focus and semantic variants. | `@uvse/nativekit/components/inputs` | Input, InputField | label, hint, error, containerStyle, leading, trailing, variant, size, shape, density, validationState | Collect a single line of controlled text. | The host validates and submits application data. |
| **TimePickerField** | Inputs | Time Picker Field component. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | label, value, onChange, onOpen, error | Use for time picker field component. | The host validates and submits application data. |
| **TOTPInput** | Inputs | Controlled six-digit authenticator input with native autofill hints and numeric filtering. | `@uvse/nativekit/components/inputs` | No direct Gluestack family import. | value, onChange, length, disabled, error, label | Collect a TOTP code without persisting or logging it. | Treat codes as secrets; the host authenticates them and owns secure submission. |
| **AdaptiveShell** | Layouts | Responsive application shell with host-provided navigation and header content. | `@uvse/nativekit/components/layouts` | Box | children, navigation, navigationRail, header | Compose the main content frame across compact and expanded widths. | No backend action or authorization is implied. |
| **Card** | Layouts | Theme-aware content container with flat, outlined, raised, interactive and selectable variants. | `@uvse/nativekit/components/layouts` | Card | children, level, variant, selected, tone, shape, density, padding, style | Group related content in a card surface. | No backend action or authorization is implied. |
| **Divider** | Layouts | Divider component. | `@uvse/nativekit/components/layouts` | Divider | style | Use for divider component. | No backend action or authorization is implied. |
| **IntroHeader** | Layouts | Intro Header component. | `@uvse/nativekit/components/layouts` | No direct Gluestack family import. | title, subtitle, leading, action | Use for intro header component. | No backend action or authorization is implied. |
| **NKText** | Layouts | NK Text component. | `@uvse/nativekit/components/layouts` | Text | variant, tone | Use for nk text component. | No backend action or authorization is implied. |
| **Section** | Layouts | Section component. | `@uvse/nativekit/components/layouts` | Box | children, style, inset | Use for section component. | No backend action or authorization is implied. |
| **SectionActions** | Layouts | Section Actions component. | `@uvse/nativekit/components/layouts` | Box | children | Use for section actions component. | No backend action or authorization is implied. |
| **SectionDescription** | Layouts | Section Description component. | `@uvse/nativekit/components/layouts` | No direct Gluestack family import. | children | Use for section description component. | No backend action or authorization is implied. |
| **SectionDivider** | Layouts | Section Divider component. | `@uvse/nativekit/components/layouts` | Box | label | Use for section divider component. | No backend action or authorization is implied. |
| **SectionHeader** | Layouts | Section Header component. | `@uvse/nativekit/components/layouts` | Box | title, description, actions, trailing | Use for section header component. | No backend action or authorization is implied. |
| **Surface** | Layouts | Semantic surface container with token-driven level, padding and radius. | `@uvse/nativekit/components/layouts` | Box | level, padding, radius | Provide a themed surface without interactive card behavior. | No backend action or authorization is implied. |
| **WelcomeScreen** | Layouts | Non-opinionated welcome layout with app-provided copy, brand and actions. | `@uvse/nativekit/components/layouts` | No direct Gluestack family import. | title, description, eyebrow, brand, illustration, backdrop, primaryActionLabel, onPrimaryAction, secondaryActionLabel, onSecondaryAction, footer, layout, style | Build a generic product entry screen without embedding authentication or routing. | No backend action or authorization is implied. |
| **AnimatedProgressBar** | Motion | Animated width (JS driver) for short progress bars; use static progress for high-frequency updates. | `@uvse/nativekit/components/motion` | No direct Gluestack family import. | value, max, durationMs, accessibilityLabel | Use for animated width (js driver) for short progress bars; use static progress for high-frequency updates. | No backend action or authorization is implied. |
| **CardSkeleton** | Motion | Card Skeleton component. | `@uvse/nativekit/components/motion` | No direct Gluestack family import. | rows | Use for card skeleton component. | No backend action or authorization is implied. |
| **FadeIn** | Motion | One-time entrance animation. Avoid using it to convey essential state. | `@uvse/nativekit/components/motion` | No direct Gluestack family import. | children, delayMs, style | Use for one-time entrance animation. avoid using it to convey essential state. | No backend action or authorization is implied. |
| **ShimmerSkeleton** | Motion | Shimmer Skeleton component. | `@uvse/nativekit/components/motion` | No direct Gluestack family import. | width, height, radius, style | Use for shimmer skeleton component. | No backend action or authorization is implied. |
| **Skeleton** | Motion | Skeleton component. | `@uvse/nativekit/components/motion` | No direct Gluestack family import. | width, height, radius, animate, style, label | Use for skeleton component. | No backend action or authorization is implied. |
| **SlideIn** | Motion | Slide In component. | `@uvse/nativekit/components/motion` | No direct Gluestack family import. | children, distance, style | Use for slide in component. | No backend action or authorization is implied. |
| **SuccessAnimation** | Motion | Success Animation component. | `@uvse/nativekit/components/motion` | No direct Gluestack family import. | label | Use for success animation component. | No backend action or authorization is implied. |
| **AnimatedTabs** | Navigation | Animated indicator with stable equal-width tabs. Host handles route/content changes. | `@uvse/nativekit/components/navigation` | No direct Gluestack family import. | See the exported TypeScript props. | Use for animated indicator with stable equal-width tabs. host handles route/content changes. | No backend action or authorization is implied. |
| **BottomNavigation** | Navigation | Bottom Navigation component. | `@uvse/nativekit/components/navigation` | No direct Gluestack family import. | See the exported TypeScript props. | Use for bottom navigation component. | No backend action or authorization is implied. |
| **Breadcrumbs** | Navigation | Breadcrumbs component. | `@uvse/nativekit/components/navigation` | No direct Gluestack family import. | items | Use for breadcrumbs component. | No backend action or authorization is implied. |
| **DataTable** | Navigation | Data Table component. | `@uvse/nativekit/components/navigation` | Box | rows, columns, keyExtractor, emptyMessage | Use for data table component. | No backend action or authorization is implied. |
| **NavigationBar** | Navigation | Controlled horizontal or vertical navigation items with selected state. | `@uvse/nativekit/components/navigation` | Box | items, value, onChange, vertical, variant, bottomInset, featuredKey, featuredTone | Render compact route or section navigation driven by the host. | No backend action or authorization is implied. |
| **NavigationRail** | Navigation | Navigation Rail component. | `@uvse/nativekit/components/navigation` | No direct Gluestack family import. | See the exported TypeScript props. | Use for navigation rail component. | No backend action or authorization is implied. |
| **Sidebar** | Navigation | Sidebar component. | `@uvse/nativekit/components/navigation` | No direct Gluestack family import. | title | Use for sidebar component. | No backend action or authorization is implied. |
| **Tabs** | Navigation | Tabs component. | `@uvse/nativekit/components/navigation` | Box | items, value, onChange, variant, size, density | Use for tabs component. | No backend action or authorization is implied. |
| **TopBar** | Navigation | Top Bar component. | `@uvse/nativekit/components/navigation` | No direct Gluestack family import. | title, subtitle, leading, trailing | Use for top bar component. | No backend action or authorization is implied. |
| **BottomSheet** | Overlays | Modal, bottom-anchored surface with optional title, footer and size. | `@uvse/nativekit/components/overlays` | No direct Gluestack family import. | visible, title, onClose, children, size, dismissible, footer | Present a focused mobile overlay or short choice flow. | No backend action or authorization is implied. |
| **CommandPalette** | Overlays | Controlled command menu. Host owns shortcut/deep-link activation and permissions. | `@uvse/nativekit/components/overlays` | No direct Gluestack family import. | visible, onClose, commands, title | Use for controlled command menu. host owns shortcut/deep-link activation and permissions. | No backend action or authorization is implied. |
| **Dialog** | Overlays | Modal confirmation, alert, destructive-action or form dialog. | `@uvse/nativekit/components/overlays` | No direct Gluestack family import. | visible, title, message, onClose, onConfirm, confirmLabel, cancelLabel, destructive, children, variant, size, density, busy, dismissible, hideCancel | Request explicit user confirmation before a host-owned action. | No backend action or authorization is implied. |
| **Popover** | Overlays | Inline anchored popover: parent must not clip overflow; use Dialog on constrained screens. | `@uvse/nativekit/components/overlays` | No direct Gluestack family import. | trigger, children, open, onOpenChange, align | Use for inline anchored popover: parent must not clip overflow; use dialog on constrained screens. | No backend action or authorization is implied. |
| **Tooltip** | Overlays | Tooltip component. | `@uvse/nativekit/components/overlays` | No direct Gluestack family import. | children, content | Use for tooltip component. | No backend action or authorization is implied. |
| **Accordion** | People | Accordion component. | `@uvse/nativekit/components/people` | No direct Gluestack family import. | title, children, defaultOpen, open, onOpenChange | Use for accordion component. | Presentation only; identity, permissions and data loading remain app-owned. |
| **AppIdentity** | People | App Identity component. | `@uvse/nativekit/components/people` | No direct Gluestack family import. | identity | Use for app identity component. | Presentation only; identity, permissions and data loading remain app-owned. |
| **Avatar** | People | Avatar component. | `@uvse/nativekit/components/people` | Avatar | name, image, size, accessibilityLabel, shape, status, tone | Use for avatar component. | Presentation only; identity, permissions and data loading remain app-owned. |
| **AvatarGroup** | People | Dense but accessible overlapping people; overflow has a real callback. | `@uvse/nativekit/components/people` | Box | people, maxVisible, size, overlap, onPersonPress, onOverflowPress | Use for dense but accessible overlapping people; overflow has a real callback. | Presentation only; identity, permissions and data loading remain app-owned. |
| **BrandBackground** | People | Layout shell; supply decorative image/gradient as background from a separate adapter. | `@uvse/nativekit/components/people` | No direct Gluestack family import. | children, style | Use for layout shell; supply decorative image/gradient as background from a separate adapter. | Presentation only; identity, permissions and data loading remain app-owned. |
| **BrandHeader** | People | Brand Header component. | `@uvse/nativekit/components/people` | No direct Gluestack family import. | identity, showTagline, compact, trailing | Use for brand header component. | Presentation only; identity, permissions and data loading remain app-owned. |
| **BrandLogo** | People | Brand Logo component. | `@uvse/nativekit/components/people` | No direct Gluestack family import. | identity, size, variant | Use for brand logo component. | Presentation only; identity, permissions and data loading remain app-owned. |
| **BrandProvider** | People | Brand Provider component. | `@uvse/nativekit/components/people` | No direct Gluestack family import. | identity, children | Use for brand provider component. | Presentation only; identity, permissions and data loading remain app-owned. |
| **FilePickerField** | People | A platform picker adapter; the UI kit does not request file system permissions. | `@uvse/nativekit/components/people` | No direct Gluestack family import. | label, files, onOpen, error, disabled | Use for a platform picker adapter; the ui kit does not request file system permissions. | Presentation only; identity, permissions and data loading remain app-owned. |
| **InvitationCard** | People | Invitation Card component. | `@uvse/nativekit/components/people` | No direct Gluestack family import. | invitation, onResend, onRevoke, busy | Use for invitation card component. | Presentation only; identity, permissions and data loading remain app-owned. |
| **InvitePersonPanel** | People | Visual invitation form with host-controlled fields; never sends email itself. | `@uvse/nativekit/components/people` | No direct Gluestack family import. | email, onEmailChange, roles, role, onRoleChange, onInvite, busy, error, helper | Use for visual invitation form with host-controlled fields; never sends email itself. | Presentation only; identity, permissions and data loading remain app-owned. |
| **MemberRoleEditor** | People | Host provides permitted roles; backend alone decides whether assignment is authorized. | `@uvse/nativekit/components/people` | No direct Gluestack family import. | title, roles, value, onChange, onSave, busy, description, error | Use for host provides permitted roles; backend alone decides whether assignment is authorized. | Presentation only; identity, permissions and data loading remain app-owned. |
| **PeopleDirectory** | People | Generic, in-memory presentation; host owns directory paging, roles and authorization. | `@uvse/nativekit/components/people` | Box | people, query, onQueryChange, onPersonPress, emptyMessage, selectedIds, onSelectionChange | Use for generic, in-memory presentation; host owns directory paging, roles and authorization. | Presentation only; identity, permissions and data loading remain app-owned. |
| **PersonCard** | People | Person Card component. | `@uvse/nativekit/components/people` | Box | person, onPress, selected, description, action | Use for person card component. | Presentation only; identity, permissions and data loading remain app-owned. |
| **ProfileCard** | People | Profile Card component. | `@uvse/nativekit/components/people` | No direct Gluestack family import. | name, subtitle, avatar, actionLabel, onAction | Use for profile card component. | Presentation only; identity, permissions and data loading remain app-owned. |
| **PaletteSelector** | Theme | Controlled palette swatch picker that changes the host-provided theme preference. | `@uvse/nativekit/components/theme` | No direct Gluestack family import. | value, onChange, includeDefault | Let users select an available semantic color palette. | No backend action or authorization is implied. |
| **ThemeModeSelector** | Theme | Controlled system, light and dark appearance selector. | `@uvse/nativekit/components/theme` | No direct Gluestack family import. | value, onChange | Let users choose the app theme mode while the host owns persistence. | No backend action or authorization is implied. |
| **MetricWidget** | Widgets | Metric Widget component. | `@uvse/nativekit/components/widgets` | Box | title, value, detail, trend, icon, state | Use for metric widget component. | No backend action or authorization is implied. |
| **PeopleWidget** | Widgets | People Widget component. | `@uvse/nativekit/components/widgets` | Box | title, people, onSeeAll | Use for people widget component. | No backend action or authorization is implied. |
| **QuickActionsWidget** | Widgets | Quick Actions Widget component. | `@uvse/nativekit/components/widgets` | Box | title, actions | Use for quick actions widget component. | No backend action or authorization is implied. |
| **WidgetGrid** | Widgets | Widget Grid component. | `@uvse/nativekit/components/widgets` | Box | children, minChildWidth, maxColumns, gap, style | Use for widget grid component. | No backend action or authorization is implied. |
| **WidgetShell** | Widgets | Widget Shell component. | `@uvse/nativekit/components/widgets` | Box | title, eyebrow, subtitle, state, message, actionLabel, onAction, headerAction, children, height, style | Use for widget shell component. | No backend action or authorization is implied. |

## Supporting public modules

These module groups are not renderable components. Export names and source-module paths below are collected from their public barrels and source files.

| Layer | Public import | Exported symbols | Source modules |
| --- | --- | --- | --- |
| Root convenience barrel | `@uvse/nativekit` | Composed and theme exports plus the UI namespace and primitive ButtonGroup alias. | index.ts, theme.ts, ui-provider.tsx |
| Providers | `@uvse/nativekit/providers` | NativeKitProvider, NativeKitProviderProps, ThemePreference, useNativeKitMode, useNativeKitPalette, useNativeKitTheme, useThemePreference, NativeKitUIProvider, NativeKitUIProviderProps | providers/index.ts, providers/provider.tsx, providers/ui-provider.tsx |
| Theme and variants | `@uvse/nativekit/theme` | NativeKitTheme, SpaceKey, SurfaceLevel, ThemeMode, ThemeOverride, createTheme, darkTheme, lightTheme, AdaptiveSize, sizeFromWidth, ComponentDensity, ComponentShape, ComponentSize, ComponentTone, ComponentVariant, FieldValidationState, FieldVariant, VariantAppearance, VariantOptions, componentSizes, densityScale, resolveFieldAppearance, resolveVariantAppearance, BundledFontWeight, SemanticTextVariant, fontWeightForVariant, PaletteId, PaletteSelection, PaletteSwatch, contrastRatio, getPalette, mixHex, paletteCatalog, paletteIds, readableTextColor, resolvePaletteOverrides, uvseBrandColors | theme/breakpoints.ts, theme/index.ts, theme/palette-presets.ts, theme/theme.ts, theme/typography.ts, theme/uvse-brand.ts, theme/variant-contract.ts |
| Utilities | `@uvse/nativekit/utils` | FieldErrors, FormValidators, filterChoices, normalizeDateInput, normalizeDecimalInput, normalizeTimeInput, validateForm, SortDirection, SortSpec, TablePage, filterTableRows, paginateRows, sortTableRows, ToastRecord, ToastSeverity, patchToast, toastLifetime, upsertToast, ScreenState, defaultStateCopy, widgetColumnCount, isAllowedExternalUrl | utils/form-utils.ts, utils/index.ts, utils/link-policy.ts, utils/states.ts, utils/table-model.ts, utils/toast-utils.ts, utils/widget-layout.ts |

| Composition category | Public import | Category exports | Source modules |
| --- | --- | --- | --- |
| buttons | `@uvse/nativekit/components/buttons` | ActionGroup, Button, ButtonProps, ButtonSize, ButtonVariant, FloatingActionMenu, FloatingActionMenuAction, GroupAction, IconButton, ToggleGroup, ToggleGroupProps, ToggleItem, activateFloatingAction | components/buttons/button.tsx, components/buttons/floating-action-menu-model.ts, components/buttons/floating-action-menu.tsx, components/buttons/groups.tsx, components/buttons/index.ts |
| data-display | `@uvse/nativekit/components/data-display` | BadgeTone, BadgeVariant, DescriptionList, ListItem, MasterDetail, MetricCard, ProgressBar, ProgressBarSize, StatusBadge, TableColumn, Timeline, VirtualizedDataTable, VirtualizedTableProps | components/data-display/advanced-data.tsx, components/data-display/data.tsx, components/data-display/display.tsx, components/data-display/index.ts |
| feedback | `@uvse/nativekit/components/feedback` | Banner, ChartSkeleton, EmptyCard, EmptyScreen, ErrorBoundary, ErrorBoundaryProps, ErrorCard, ErrorScreen, FeedbackTone, FormSkeleton, InlineAlert, ListSkeleton, LoadingCard, LoadingIndicator, LoadingScreen, MaintenanceScreen, NotificationCenter, NotificationItem, OfflineScreen, PartialSuccessScreen, SessionExpiredScreen, Snackbar, StateCard, StateView, SuccessCard, SuccessScreen, TableSkeleton, ToastInput, ToastPlacement, ToastProvider, UnauthorizedScreen, useToast | components/feedback/error-boundary.tsx, components/feedback/extra-skeletons.tsx, components/feedback/feedback.tsx, components/feedback/index.ts, components/feedback/notifications.tsx, components/feedback/screens.tsx, components/feedback/templates.tsx |
| identity | `@uvse/nativekit/components/identity` | CodeVerificationCard, ConsentCheckbox, ConsentChoice, ConsentGroup, ConsentReviewCard, ConsentSelection, CopyableLink, DeepLink, ExternalLink, Link, LinkPreview, LinkProps, PrivacyPolicyAcceptance, RecoveryCodeBackup, RecoveryCodeGrid, RecoveryCodeInput, SecureCodeDisplay, TermsAcceptance, consentSummary, missingRequiredConsents | components/identity/consent-model.ts, components/identity/consent.tsx, components/identity/index.ts, components/identity/links.tsx, components/identity/recovery.tsx |
| inputs | `@uvse/nativekit/components/inputs` | CheckboxField, Choice, CurrencyField, DatePickerField, FieldProps, MultiSelectField, NumberField, OTPInput, OTPInputProps, PasswordField, RadioGroup, SegmentedControl, SelectField, SelectFieldProps, SwitchField, TOTPInput, TOTPInputProps, TextField, TimePickerField | components/inputs/advanced-inputs.tsx, components/inputs/choices.tsx, components/inputs/index.ts, components/inputs/inputs.tsx |
| layouts | `@uvse/nativekit/components/layouts` | AdaptiveShell, Card, CardProps, CardVariant, Divider, IntroHeader, NKText, Section, SectionActions, SectionDescription, SectionDivider, SectionHeader, Surface, TextTone, TextVariant, WelcomeLayout, WelcomeScreen, WelcomeScreenProps, elevation, useAdaptiveLayout | components/layouts/index.ts, components/layouts/layout.tsx, components/layouts/sections.tsx, components/layouts/surface.tsx, components/layouts/welcome.tsx |
| motion | `@uvse/nativekit/components/motion` | AnimatedProgressBar, CardSkeleton, FadeIn, ShimmerSkeleton, Skeleton, SlideIn, SuccessAnimation, useReducedMotion | components/motion/advanced-motion.tsx, components/motion/entrances.tsx, components/motion/index.ts, components/motion/motion.tsx |
| navigation | `@uvse/nativekit/components/navigation` | AnimatedTabs, BottomNavigation, Breadcrumbs, Crumb, DataColumn, DataTable, NavigationBar, NavigationIcon, NavigationItem, NavigationProps, NavigationRail, Sidebar, Tabs, TabsVariant, TopBar, renderNavigationIcon | components/navigation/advanced-navigation.tsx, components/navigation/animated-tabs.tsx, components/navigation/index.ts, components/navigation/more-navigation.tsx, components/navigation/navigation.tsx |
| overlays | `@uvse/nativekit/components/overlays` | BottomSheet, BottomSheetSize, CommandItem, CommandPalette, Dialog, DialogSize, DialogVariant, Popover, Tooltip | components/overlays/advanced-overlays.tsx, components/overlays/index.ts, components/overlays/overlays.tsx |
| people | `@uvse/nativekit/components/people` | Accordion, AppIdentity, Avatar, AvatarGroup, AvatarShape, AvatarStatus, BrandBackground, BrandHeader, BrandIdentity, BrandLogo, BrandLogoRenderProps, BrandProvider, FilePickerField, InvitationCard, InvitationDisplay, InvitationDisplayStatus, InvitePersonPanel, MemberRoleEditor, PeopleDirectory, PersonCard, PersonDisplay, ProfileCard, useBrandIdentity | components/people/branding.tsx, components/people/index.ts, components/people/people-management.tsx, components/people/people.tsx, components/people/polish.tsx |
| theme | `@uvse/nativekit/components/theme` | PaletteSelector, ThemeModeSelector | components/theme/index.ts, components/theme/palette-selectors.tsx |
| widgets | `@uvse/nativekit/components/widgets` | MetricWidget, PeopleWidget, QuickActionsWidget, WidgetGrid, WidgetShell, WidgetShellProps, WidgetState | components/widgets/index.ts, components/widgets/widgets.tsx |

## Optional package directory

| Package | Use when |
| --- | --- |
| `@uvse/nativekit-icons` | Icon adapters such as Ionicons; platform icon peers remain app-owned. |
| `@uvse/nativekit-charts` | SVG charts and data visualizations not included in generic core. |
| `@uvse/nativekit-motion` | Optional Lottie animations with reduced-motion behavior. |
| `@uvse/nativekit-files` | Upload/download UI; picker, transport and authorization are host-supplied. |
| `@uvse/nativekit-tree` | Controlled hierarchical selection; selection does not grant authorization. |
| `@uvse/nativekit-patterns` | Token-aware SVG surface decoration. |
| `@uvse/nativekit-a11y` | Optional native focus and keyboard integration in a development build. |
| `@uvse/nativekit-workflows` | Generic workflow transitions; server confirmation remains authoritative. |
| `@uvse/nativekit-brand-uvse` | Optional UVSE identity mark; generic consumers supply their own brand. |

> Registry rows are generated from the exported source barrels. Run `pnpm verify:component-inventory` after changing component exports; the check fails on missing, stale or duplicate entries and invalid subpaths.

<!-- nativekit-component-inventory:end -->
