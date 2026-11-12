/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.tsx",
    "../../packages/nativekit/lib/**/*.{js,jsx}",
    "../../packages/nativekit-workflows/lib/**/*.{js,jsx}",
  ],
  presets: [require("nativewind/preset"), require("@uvse/nativekit/nativewind")],
  theme: { extend: {} },
  plugins: [],
};
