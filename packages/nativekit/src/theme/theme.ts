/** Generic semantic design tokens. No UVSE brand dependency. */
export type ThemeMode = "light" | "dark";
export type SpaceKey = "xs" | "sm" | "md" | "lg" | "xl";
export type SurfaceLevel = "canvas" | "surface" | "raised" | "floating" | "inset";

export interface NativeKitTheme {
  colors: {
    canvas: string; surface: string; raised: string; inset: string;
    foreground: string; muted: string; primary: string; onPrimary: string;
    secondary: string; onSecondary: string; accent: string; onAccent: string;
    border: string; borderStrong: string;
    success: string; warning: string; danger: string; info: string;
    skeleton: string; overlay: string; focus: string;
  };
  spacing: Record<SpaceKey, number>;
  radius: Record<"sm" | "md" | "lg" | "xl" | "full", number>;
  typography: {
    heading?: string; body?: string; label?: string; mono?: string; display?: string; numeric?: string;
  };
  motion: { quick: number; standard: number; deliberate: number };
}
export type ThemeOverride = {
  colors?: Partial<NativeKitTheme["colors"]>;
  spacing?: Partial<NativeKitTheme["spacing"]>;
  radius?: Partial<NativeKitTheme["radius"]>;
  typography?: Partial<NativeKitTheme["typography"]>;
  motion?: Partial<NativeKitTheme["motion"]>;
};

const foundation = {
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 8, md: 12, lg: 18, xl: 24, full: 9999 },
  typography: {
    heading: "IBM Plex Sans",
    body: "Inter",
    label: "Inter",
    mono: "Fira Code",
    display: "IBM Plex Sans",
    numeric: "Fira Code",
  },
  motion: { quick: 140, standard: 220, deliberate: 320 },
} satisfies Omit<NativeKitTheme, "colors">;

export const lightTheme: NativeKitTheme = {
  ...foundation,
  colors: {
    canvas: "#F5F7FB", surface: "#FFFFFF", raised: "#FFFFFF", inset: "#EFF3F8",
    foreground: "#142134", muted: "#53657C", primary: "#244C75", onPrimary: "#FFFFFF",
    secondary: "#E7EEF7", onSecondary: "#244C75", accent: "#E7EEF7", onAccent: "#244C75", border: "#DDE5EF",
    borderStrong: "#9AACC1", success: "#137A55", warning: "#916314",
    danger: "#B42318", info: "#205B9B", skeleton: "#E4EBF3",
    overlay: "rgba(12, 29, 48, 0.45)", focus: "#3A77AD",
  },
};

export const darkTheme: NativeKitTheme = {
  ...foundation,
  colors: {
    canvas: "#0B1728", surface: "#14263B", raised: "#1B3049", inset: "#0D2035",
    foreground: "#F4F8FD", muted: "#C7D4E4", primary: "#A8CEEF", onPrimary: "#10273F",
    secondary: "#213C58", onSecondary: "#F4F8FD", accent: "#213C58", onAccent: "#F4F8FD", border: "#38516D",
    borderStrong: "#6C86A4", success: "#87E0B6", warning: "#FFD28B",
    danger: "#FFB4AB", info: "#A3D3FF", skeleton: "#28415D",
    overlay: "rgba(0, 5, 13, 0.68)", focus: "#87C9FF",
  },
};

export function createTheme(mode: ThemeMode = "light", overrides: ThemeOverride = {}): NativeKitTheme {
  const base = mode === "dark" ? darkTheme : lightTheme;
  return {
    colors: { ...base.colors, ...overrides.colors },
    spacing: { ...base.spacing, ...overrides.spacing },
    radius: { ...base.radius, ...overrides.radius },
    typography: { ...base.typography, ...overrides.typography },
    motion: { ...base.motion, ...overrides.motion },
  };
}
