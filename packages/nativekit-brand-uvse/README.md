# @uvse/nativekit-brand-uvse

An optional UVSE-specific logo package preserving the geometry of the uploaded `uvse.svg`. Its `UVSESymbol`, `UVSELogoLockup` and `makeUVSEIdentity` support automatic semantic palette colors or explicit `tone`/`color`, sizes, and light/dark/system via the NativeKitProvider. The core UI kit remains company-neutral.

```tsx
<NativeKitProvider mode='system' palette='palette-3'>
  <BrandProvider identity={makeUVSEIdentity({tagline:'Work made simple'})}>
    <BrandHeader />
  </BrandProvider>
</NativeKitProvider>
```

The original source SVG is included for traceability, but the React Native component uses sanitised explicit Circle/Path geometry with dynamic colors. This package is not validated on physical devices.
