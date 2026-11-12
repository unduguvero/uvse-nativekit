const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");
const config = getDefaultConfig(__dirname);

const resolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  const isReactNativeCss =
    moduleName === "react-native-css" ||
    moduleName.startsWith("react-native-css/");
  const resolverContext = isReactNativeCss
    ? { ...context, originModulePath: `${__dirname}/package.json` }
    : context;

  return (resolveRequest ?? context.resolveRequest)(
    resolverContext,
    moduleName,
    platform,
  );
};

// NativeWind v5: CSS-first Tailwind 4. Keep Expo's workspace-aware resolver.
module.exports = withNativewind(config);
