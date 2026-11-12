---
name: nativekit-accessibility
description: Audit and improve NativeKit components, onboarding, motion and charts for accessible React Native interactions.
---
# NativeKit accessibility audit
1. Read docs/verification.md, docs/design-system.md and the component catalogue.
2. Check semantics on both Android TalkBack and iOS VoiceOver; inspect state names, labels, hints, announcements and focus order.
3. Verify dynamic text size, RTL, keyboard/focus, reduced motion and large touch targets.
4. Verify foreground/background and gradient overlay contrast in actual theme tokens; do not rely solely on token-only results.
5. Test password and OTP autofill/paste without logging secrets.
6. Ensure toasts are supplementary: persistent critical errors remain visible, and users can access recovery actions.
7. For charts, expose accessible textual descriptions of data; patterns should not depend solely on color.
8. Record actual test devices, OS, test result and remaining gaps in STATUS.md and verification ledger.
