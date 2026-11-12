# @uvse/nativekit-a11y

Optional advanced native accessibility and keyboard-focus features built on react-native-a11y 0.9.x. Requires Expo prebuild/native development builds or bare React Native. Expo Go is unsupported.

## Example
```tsx
import { AccessibleFocusFrame, AccessibleFocusTrap, AccessiblePaneTitle } from '@uvse/nativekit-a11y';
<AccessibleFocusFrame style={{ flex:1 }}>
  <AccessiblePaneTitle title='Settings' />
  {modalOpen && <AccessibleFocusTrap forceLock>
    <SettingsDialog />
  </AccessibleFocusTrap>}
</AccessibleFocusFrame>
```

Also exports AccessibleScreenChange, AccessibleAction, FocusOrder, FocusIndex, AccessibleInfo, A11y, announce, describeStep and describeProgress.

## Non-negotiable accessibility
FocusTrap must be nested in FocusFrame; test focus restoration on close, TalkBack, VoiceOver and physical keyboard. Announcements must never contain OTPs, passwords, recovery codes, or confidential documents. Do not install this package alongside the mutually exclusive react-native-a11y-order/react-native-external-keyboard split packages.

## Testing
Build native Android/iOS binaries and run on real devices. React Native JS exports alone cannot validate keyboard focus or platform native module linking. See docs/native-integrations.md.
