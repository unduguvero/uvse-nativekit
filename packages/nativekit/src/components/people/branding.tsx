import React, { createContext, useContext } from "react";
import { Image, View, type ImageSourcePropType, type ImageStyle, type ViewStyle } from "react-native";
import { useNativeKitMode, useNativeKitTheme } from "../../providers/provider";
import { NKText } from "../layouts/surface";

export interface BrandLogoRenderProps { size: number; color: string; mode: "light" | "dark" }
export interface BrandIdentity {
  /** Generic, app-provided identity. The UI kit never loads remote company data. */
  name: string;
  shortName?: string;
  tagline?: string;
  logo?: ImageSourcePropType;
  logoDark?: ImageSourcePropType;
  /** Theme-aware vector/custom logo, supplied by the consuming application. */
  logoRenderer?: (props: BrandLogoRenderProps) => React.ReactNode;
  accessibilityLabel?: string;
}
const BrandContext = createContext<BrandIdentity | null>(null);
export function BrandProvider({ identity, children }: {
  identity: BrandIdentity; children: React.ReactNode;
}) {
  return <BrandContext.Provider value={identity}>{children}</BrandContext.Provider>;
}
export function useBrandIdentity() { return useContext(BrandContext); }

export function BrandLogo({ identity, size = 56, variant = "square" }: {
  identity?: BrandIdentity; size?: number; variant?: "square" | "rounded" | "circle";
}) {
  const t = useNativeKitTheme();
  const mode = useNativeKitMode();
  const provided = useBrandIdentity();
  const brand = identity ?? provided;
  const initials = (brand?.shortName ?? brand?.name ?? "App").trim().split(/\s+/)
    .slice(0, 2).map((part) => part.slice(0, 1)).join("").toUpperCase();
  const radius = variant === "circle" ? size / 2 : variant === "rounded" ? t.radius.lg : t.radius.sm;
  const source = mode === "dark" ? (brand?.logoDark ?? brand?.logo) : brand?.logo;
  return <View accessible accessibilityRole="image"
    accessibilityLabel={brand?.accessibilityLabel ?? (brand ? brand.name + " logo" : "App logo")}
    style={{ width: size, height: size, borderRadius: radius, backgroundColor: t.colors.secondary,
      alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
    {brand?.logoRenderer ? brand.logoRenderer({size,color:t.colors.primary,mode})
      : source ? <Image source={source} resizeMode="contain"
      style={{ width: size, height: size, borderRadius: radius } as ImageStyle} />
      : <NKText variant="heading" style={{ color: t.colors.onSecondary }}>{initials || "A"}</NKText>}
  </View>;
}

export function BrandHeader({ identity, showTagline = true, compact = false, trailing }: {
  identity?: BrandIdentity; showTagline?: boolean; compact?: boolean; trailing?: React.ReactNode;
}) {
  const t = useNativeKitTheme();
  const contextBrand = useBrandIdentity();
  const brand = identity ?? contextBrand;
  return <View style={{ flexDirection: "row", alignItems: "center", gap: t.spacing.md }}>
    <BrandLogo identity={brand ?? undefined} size={compact ? 36 : 54} variant="rounded" />
    <View style={{ flex: 1, gap: 3 }}>
      <NKText variant={compact ? "label" : "heading"} numberOfLines={2}>{brand?.name ?? "Application"}</NKText>
      {showTagline && brand?.tagline ? <NKText tone="muted" variant="caption" numberOfLines={2}>
        {brand.tagline}
      </NKText> : null}
    </View>
    {trailing}
  </View>;
}
export function AppIdentity({ identity }: { identity?: BrandIdentity }) {
  const t = useNativeKitTheme();
  const contextBrand = useBrandIdentity();
  const brand = identity ?? contextBrand;
  return <View style={{ alignItems: "center", gap: t.spacing.sm }}>
    <BrandLogo identity={brand ?? undefined} size={72} variant="rounded" />
    <NKText variant="title" style={{ textAlign: "center" }}>{brand?.name ?? "Application"}</NKText>
    {brand?.tagline ? <NKText tone="muted" style={{ textAlign: "center" }}>
      {brand.tagline}
    </NKText> : null}
  </View>;
}
/** Layout shell; supply decorative image/gradient as background from a separate adapter. */
export function BrandBackground({ children, style }: {
  children: React.ReactNode; style?: ViewStyle;
}) {
  const t = useNativeKitTheme();
  return <View style={[{ flex: 1, backgroundColor: t.colors.canvas }, style]}>{children}</View>;
}
