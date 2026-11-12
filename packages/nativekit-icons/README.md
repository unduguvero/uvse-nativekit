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
