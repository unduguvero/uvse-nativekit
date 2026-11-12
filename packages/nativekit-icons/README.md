# @uvse/nativekit-icons

Opt-in icon adapters. Core NativeKit contains no icon family, and applications may choose Lucide, modular Ionicons or their own icon rendering.

## Lucide (existing)
```tsx
import { Icon } from '@uvse/nativekit-icons';
import { Bell } from 'lucide-react-native';
<Icon component={Bell} size={20} />
```

## Modular Ionicons (new optional subpath)
```tsx
import { Ionicon } from '@uvse/nativekit-icons/ionicons';
<Ionicon name='accessibility-outline' size={24} />
```

Install the optional peer @react-native-vector-icons/ionicons 14.x in the app only if using the subpath. The adapter uses dynamic imports (not static font imports); follow the selected Expo SDK's font handling documentation. Static icon imports may require an Expo config plugin.

Do not install deprecated monolithic react-native-vector-icons as a requirement for NativeKit. Test Android/iOS glyph rendering, app startup and accessibility labels. React Native and react-native-svg versions must be compatible with the chosen Expo SDK.

## State-aware icons (active vs inactive)

An active tab/button can use a completely different icon instead of only
changing its color. The new `StateIcon` is controlled by a route or parent
state; it never guesses or stores which screen is selected.

```tsx
import { Bell, BellRing, Bookmark, BookmarkCheck } from "lucide-react-native";
import { StateIcon, StateIconButton } from "@uvse/nativekit-icons";

// Route determines which glyph to show: an inactive bell or an active ringing bell.
<StateIcon icon={Bell} activeIcon={BellRing}
  active={currentScreen === "inbox"} size={22} />

// An accessible icon-only toggle; keep its state in the screen/store.
<StateIconButton
  icon={Bookmark}
  activeIcon={BookmarkCheck}
  active={saved}
  onPress={() => setSaved(!saved)}
  accessibilityLabel="Save item"
  activeAccessibilityLabel="Remove saved item"
/>
```

Only the icon changes; the corresponding navigation or button remains
accessible. The Button wrapper maintains a minimum 44-point hit target and
reports its `accessibilityState.selected`. Use a real accessibilityLabel for
icon-only controls. `StateIcon` also supports `activeColor`,
`activeStrokeWidth` and `activeFill` for alternate visual treatments.

### NativeKit Tabs and NavigationBar

The core `Tabs` and `NavigationBar` accept both `icon` and `activeIcon`
as React elements, or an icon renderer function receiving the selected state.

```tsx
import { Tabs } from "@uvse/nativekit";
import { StateIcon } from "@uvse/nativekit-icons";
import { LayoutDashboard, LayoutGrid, Bell, BellRing } from "lucide-react-native";

const items = [
  { key: "home", label: "Overview",
    icon: (active: boolean) =>
      <StateIcon icon={LayoutDashboard} activeIcon={LayoutGrid} active={active} /> },
  { key: "inbox", label: "Inbox",
    icon: (active: boolean) =>
      <StateIcon icon={Bell} activeIcon={BellRing} active={active} /> },
];
<Tabs items={items} value={screen} onChange={setScreen} />;
```

Alternatively use `icon: <Bell />` with `activeIcon: <BellRing />` when
the two glyphs have fixed presentation. The callback form is recommended if
the icon should change its theme color and stroke weight as well.

### Outline-to-filled Ionicons

```tsx
import { Ionicon } from "@uvse/nativekit-icons/ionicons";
<Ionicon name="home-outline" activeName="home" active={isSelected} size={22} />
```

This is an optional modular font family; install its peer dependency in the
app only when using Ionicons. Lucide remains the default SVG family and should
be imported individually. Do not bundle full icon collections or make a
global registry that imports every glyph.
