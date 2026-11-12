const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");
const config = getDefaultConfig(__dirname);
// NativeWind v5: CSS-first Tailwind 4. Keep Expo's workspace-aware resolver.
module.exports = withNativewind(config);
