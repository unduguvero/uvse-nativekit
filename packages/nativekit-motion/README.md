# @uvse/nativekit-motion

Optional Lottie status illustration adapter; not required by core NativeKit.

## Install
Host consumes the local tgz and installs the peer lottie-react-native version compatible with its Expo/RN SDK. Supply your own local or verified Lottie JSON; NativeKit includes no third-party copyrighted animations.

## Example
```tsx
import { MotionStatus } from '@uvse/nativekit-motion';
<MotionStatus phase={status} sources={{ loading: require('./assets/loading.json') }}
  detail='Processing request' />
```

LottieIllustration accepts source, accessibilityLabel, optional fallback, dimensions, autoPlay, loop and onAnimationFinish. The hook from core checks OS reduced-motion; fallback is static and labeled. MotionStatus phase is controlled by the app, not the Lottie playback state. A server-confirmed result must precede any success phase.

## Testing
Use examples/native-integrations with Expo development builds; perform Android/iOS device runs, reduced-motion tests and memory profiling. Do not assume native support based solely on a Metro export.
