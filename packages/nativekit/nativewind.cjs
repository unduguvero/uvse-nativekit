/**
 * Optional NativeWind v4 / Tailwind v3 preset.
 * Static fallback palette; runtime NativeKitProvider themes remain independent.
 * Host must also use require("nativewind/preset") and withNativeWind.
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        nk: {
          canvas: "#F5F7FB",
          surface: "#FFFFFF",
          raised: "#FFFFFF",
          inset: "#EFF3F8",
          foreground: "#142134",
          muted: "#53657C",
          primary: "#244C75",
          border: "#DDE5EF",
          success: "#137A55",
          warning: "#916314",
          danger: "#B42318",
        },
        "nk-dark": {
          canvas: "#0B1728",
          surface: "#14263B",
          raised: "#1B3049",
          inset: "#0D2035",
          foreground: "#F4F8FD",
          muted: "#C7D4E4",
          primary: "#A8CEEF",
          border: "#38516D",
        },
      },
      borderRadius: { nk: "12px", "nk-lg": "18px" },
      boxShadow: { "nk-soft": "0 3px 12px rgba(12,29,48,0.09)" },
    },
  },
};
