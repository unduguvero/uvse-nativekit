import React, { createContext, useContext, useMemo } from "react";
import { useColorScheme } from "react-native";
import { createTheme, type NativeKitTheme, type ThemeMode, type ThemeOverride } from "../theme/theme";
import { resolvePaletteOverrides, type PaletteSelection } from "../theme/palette-presets";

export type ThemePreference = ThemeMode | "system";
interface ThemeContextValue {
  mode: ThemeMode; preference: ThemePreference; palette: PaletteSelection; theme: NativeKitTheme;
}
const Context = createContext<ThemeContextValue>({
  mode:"light", preference:"light", palette:"uvse", theme:createTheme("light",resolvePaletteOverrides("uvse","light",createTheme("light"))),
});
export interface NativeKitProviderProps {
  children: React.ReactNode;
  /** "system" tracks the operating system setting, light/dark are explicit. */
  mode?: ThemePreference;
  /** A palette themes all canvas/surface/text/accent tokens; safety status colors remain independent. */
  palette?: PaletteSelection;
  overrides?: ThemeOverride;
}
export function NativeKitProvider({
  children, mode = "light", palette = "uvse", overrides,
}: NativeKitProviderProps) {
  const system = useColorScheme();
  const effective: ThemeMode = mode === "system" ? (system === "dark" ? "dark" : "light") : mode;
  const theme = useMemo(() => {
    const base = createTheme(effective);
    const paletteOverrides = resolvePaletteOverrides(palette,effective,base);
    return createTheme(effective,{
      ...paletteOverrides,...overrides,
      colors:{...paletteOverrides.colors,...overrides?.colors},
    });
  },[effective,palette,overrides]);
  const value = useMemo(()=>({mode:effective,preference:mode,palette,theme}),
    [effective,mode,palette,theme]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useNativeKitTheme():NativeKitTheme {return useContext(Context).theme;}
export function useNativeKitMode():ThemeMode {return useContext(Context).mode;}
export function useThemePreference():ThemePreference {return useContext(Context).preference;}
export function useNativeKitPalette():PaletteSelection {return useContext(Context).palette;}
