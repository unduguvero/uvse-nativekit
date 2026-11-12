const { getDefaultConfig } = require("expo/metro-config");
// UI components have deterministic styles; no NativeWind source scanning required.
module.exports = getDefaultConfig(__dirname);
