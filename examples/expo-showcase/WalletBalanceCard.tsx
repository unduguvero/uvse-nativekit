import React, { useState } from "react";
import { Pressable, View, useWindowDimensions } from "react-native";
import { ArrowDownLeft, ArrowUpRight, Download, Eye, EyeOff } from "lucide-react-native";
import { NKText, useNativeKitTheme } from "@uvse/nativekit";

export type WalletPreviewAction = "deposit" | "send" | "withdraw";
export interface WalletBalanceCardProps {
  balance: number; inflow: number; outflow: number;
  currency?: string; onAction: (action: WalletPreviewAction) => void;
}
const formatMoney = (value: number) =>
  Number.isFinite(value) ? new Intl.NumberFormat("en-KE", {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }).format(value) : "—";

/** Presentation only: source balances, action availability, and all finance
 * operations must come from the host application and authoritative API. */
export function WalletBalanceCard({ balance, inflow, outflow,
  currency = "KES", onAction }: WalletBalanceCardProps) {
  const t = useNativeKitTheme();
  const [visible, setVisible] = useState(true);
  const { width } = useWindowDimensions();
  const buttons = [
    { id: "deposit", label: "Deposit", icon: ArrowDownLeft },
    { id: "send", label: "Send", icon: ArrowUpRight },
    { id: "withdraw", label: "Withdraw", icon: Download },
  ] as const;
  return <View style={{
    padding: 22, borderRadius: 24, backgroundColor: t.colors.surface,
    borderWidth: 1, borderColor: t.colors.border,
    shadowColor: "#142636", shadowOpacity: 0.07, shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 }, elevation: 3, gap: 19,
  }}>
    <View style={{ gap: 9, alignItems: "center" }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <NKText tone="muted" variant="label">Available balance</NKText>
        <Pressable accessibilityRole="button"
          accessibilityLabel={visible ? "Hide wallet balance" : "Show wallet balance"}
          accessibilityState={{ expanded: visible }}
          onPress={() => setVisible(value => !value)}
          style={{ minWidth: 44, minHeight: 44, justifyContent: "center", alignItems: "center" }}>
          {visible ? <Eye size={21} color={t.colors.foreground} /> :
            <EyeOff size={21} color={t.colors.foreground} />}
        </Pressable>
      </View>
      <View style={{ flexDirection: "row", alignItems: "baseline", gap: 7,
        flexWrap: "wrap", justifyContent: "center" }}>
        <NKText variant="label" style={{ color: t.colors.foreground, fontSize: 17 }}>
          {visible ? currency : ""}
        </NKText>
        <NKText variant="numeric" style={{ color: t.colors.foreground,
          fontSize: width < 360 ? 26 : 32, lineHeight: 43 }}>
          {visible ? formatMoney(balance) : "••••••"}
        </NKText>
      </View>
    </View>
    <View style={{ flexDirection: "row", justifyContent: "space-around", gap: 6 }}>
      {buttons.map(({ id, label, icon: Icon }) => <Pressable key={id}
        accessibilityRole="button" accessibilityLabel={label + " (preview)"}
        onPress={() => onAction(id)}
        style={{ flex: 1, minHeight: 92, alignItems: "center", gap: 8 }}>
        <View style={{ width: 54, height: 54, borderRadius: 27,
          backgroundColor: id === "deposit" ? t.colors.accent : t.colors.inset,
          borderWidth: 1, borderColor: id === "deposit" ? t.colors.accent : t.colors.border,
          alignItems: "center", justifyContent: "center" }}>
          <Icon size={23} color={id === "deposit" ? t.colors.onAccent : t.colors.primary}
            strokeWidth={2.1} />
        </View>
        <NKText variant="label" style={{ fontSize: 12 }}>{label}</NKText>
      </Pressable>)}
    </View>
    <View style={{ borderTopWidth: 1, borderColor: t.colors.border,
      flexDirection: "row", paddingTop: 16 }}>
      {([
        { label: "Inflow", amount: inflow, color: t.colors.success, icon: ArrowDownLeft },
        { label: "Outflow", amount: outflow, color: t.colors.danger, icon: ArrowUpRight },
      ] as const).map((entry, index) => {
        const Icon = entry.icon;
        return <View key={entry.label} style={{
          flex: 1, paddingLeft: index ? 16 : 0,
          borderLeftWidth: index ? 1 : 0, borderColor: t.colors.border, gap: 7,
        }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
            <Icon size={15} color={entry.color} />
            <NKText variant="caption" tone="muted">{entry.label}</NKText>
          </View>
          <NKText variant="numeric" style={{ fontSize: width < 360 ? 12 : 14 }}
            numberOfLines={1}>
            {visible ? currency + " " + formatMoney(entry.amount) : "••••••"}
          </NKText>
        </View>;
      })}
    </View>
    <NKText variant="caption" tone="muted" style={{ fontSize: 10, textAlign: "center" }}>
      Illustrative values • no live account connected
    </NKText>
  </View>;
}
