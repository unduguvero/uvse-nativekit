---
name: nativekit-native-integrations
description: Implement and verify optional native Lottie, accessibility and icon adapters without contaminating NativeKit core or Expo Go usage.
---
# Native integration engineering
1. Read AGENTS.md, docs/native-integrations.md, docs/distribution.md, STATUS.md and docs/verification.md.
2. Keep optional native modules outside @uvse/nativekit; use peer dependencies and explicit subpaths.
3. Align React Native, React, Expo, Lottie, native a11y and icons versions with one tested Expo SDK.
4. For Lottie, provide static accessible reduced-motion fallbacks, no non-licensed animation assets, no invented status success.
5. For native accessibility, FocusTrap belongs inside FocusFrame, use keyboard/VoiceOver/TalkBack tests, and never announce secrets.
6. Keep modular icon imports isolated; do not add legacy all-in-one icon packages by default.
7. Verify all eight immutable .tgz packages, both isolated Expo JS exports, signed native development builds and physical devices.
8. Update tests, showcase, component catalogue and STATUS.md. Never mark an unverified adapter as production-ready.
