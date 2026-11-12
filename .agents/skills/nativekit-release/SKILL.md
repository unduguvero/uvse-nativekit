---
name: nativekit-release
description: Validate versioned local NativeKit tgz packages for independent React Native and Expo consumers.
---
# Archive release checklist
1. Confirm source verification and security/a11y/compatibility checks.
2. Build all nine packages in dependency order.
3. Run pnpm pack:local, verify SHA256SUMS and tar package/lib exports.
4. Install exact tgz files in fresh isolated Expo consumer; no unpublished npm fallback.
5. Verify peer dependencies: one React/RN instance, compatible SVG/NativeWind/Expo setup.
6. Build Android and iOS; run phone/tablet interaction tests.
7. Record version, SHA256, Git commit, tests and known issues.
8. Only then promote an immutable tarball to uvse-mobile/vendor with lockfile update.
9. Do not publish any registry package without an explicit release decision.

10. Verify seven baseline and nine native tarball consumer JS exports; separately test native a11y/Lottie/icons with actual Android/iOS development builds, not Expo Go.
