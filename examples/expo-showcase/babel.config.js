module.exports = function (api) {
  api.cache(true);
  // NativeWind 5 compiles styles through Metro/PostCSS; no legacy v4 Babel plugin.
  return { presets: ["babel-preset-expo"] };
};
