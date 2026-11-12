undefined
## Palette, brand, people and widget acceptance
- Verify each of eight palettes retains its five original named swatches and eleven shade stops (440 total); verify Palette 4 has two distinct Celadon swatches and no global CSS collisions.
- Validate primary/onPrimary contrast >= 4.5:1 (pure tests) and all controls/gradients/backgrounds by screenshot+device tests. Keep semantic statuses unaffected.
- Test live system appearance changes while NativeKitProvider is mounted, and controlled palette swapping with nested SVG patterns and UVSE brand logo.
- Validate all 10 local tarballs and isolated Expo baseline (eight packages) plus native adapters (ten) exports; React/native peers remain singleton.
- Verify welcome on compact phones/tablets, people list with long names, avatars/overflow, button exclusive/multi radio/checkbox semantics, widget grid width measurement and loading/error states.
- Test keyboard, TalkBack, VoiceOver, reduced motion, font scaling and high contrast. Do not persist membership/credentials/consent in core.
