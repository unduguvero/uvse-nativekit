import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View, useColorScheme, useWindowDimensions } from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { IBMPlexSans_700Bold } from "@expo-google-fonts/ibm-plex-sans";
import { Inter_400Regular, Inter_600SemiBold } from "@expo-google-fonts/inter";
import { FiraCode_400Regular } from "@expo-google-fonts/fira-code";
import {
  ArrowRight, ArrowUpRight, Bell, Building2, ChevronRight, CircleHelp, Clock3,
  FileText, Home, Layers3, LayoutDashboard, Plus, Search, Settings2,
  ShieldCheck, UsersRound, Wallet, X, LayoutGrid, Building, Users,
  WalletCards, BellRing, Layers, Settings,
} from "lucide-react-native";
import {
  BrandProvider, Button, Card, NativeKitUIProvider, NKText, OTPInput, PasswordField,
  ProgressBar, StateView, SwitchField, Tabs, useNativeKitTheme,
  useToast, type PaletteSelection, type ThemePreference,
} from "@uvse/nativekit";
import { StateIcon } from "@uvse/nativekit-icons";
import { LineChart } from "@uvse/nativekit-charts";
import { makeUVSEIdentity, UVSESymbol } from "@uvse/nativekit-brand-uvse";
import { ReferenceHero as Hero, ReferenceMetric as Metric, ReferencePageIntro } from "./ReferencePieces";
import { GluestackGallery } from "./GluestackGallery";
import { AdvancedGallery } from "./AdvancedGallery";
import { GraphicsGallery } from "./GraphicsGallery";
import { IdentityFilesGallery } from "./IdentityFilesGallery";
import { PatternGallery } from "./PatternGallery";
import { PeopleBrandGallery } from "./PeopleBrandGallery";
import { TreeGallery } from "./TreeGallery";
import { VariantsGallery } from "./VariantsGallery";
import { WorkflowGallery } from "./WorkflowGallery";

const NAV = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, activeIcon: LayoutGrid },
  { id: "communities", label: "Communities", icon: Building2, activeIcon: Building },
  { id: "people", label: "Members", icon: UsersRound, activeIcon: Users },
  { id: "wallets", label: "Wallets", icon: Wallet, activeIcon: WalletCards },
  { id: "inbox", label: "Inbox", icon: Bell, activeIcon: BellRing },
  { id: "showcase", label: "Component library", icon: Layers3, activeIcon: Layers },
  { id: "settings", label: "Appearance", icon: Settings2, activeIcon: Settings },
] as const;
type Screen = (typeof NAV)[number]["id"];
type Props = {
  mode: ThemePreference; onModeChange: (mode: ThemePreference) => void;
  palette: PaletteSelection; onPaletteChange: (palette: PaletteSelection) => void;
};
const groups = [
  { name: "Kasarani Savings Circle", people: 84, type: "Savings group", initials: "KS", accent: "#D9EEE4", ink: "#165C46" },
  { name: "Imara Youth Initiative", people: 52, type: "Youth development", initials: "IY", accent: "#FBE9CD", ink: "#8B5A19" },
  { name: "Mwea Farmers Network", people: 126, type: "Agriculture", initials: "MF", accent: "#DCEAFB", ink: "#2D5984" },
  { name: "Jirani Women Collective", people: 63, type: "Community development", initials: "JW", accent: "#F2E1F2", ink: "#79427D" },
] as const;
const people = [
  { name: "Grace Wanjiku", role: "CBO Admin", group: "Umoja Community CBO", initials: "GW" },
  { name: "Peter Otieno", role: "Group Leader", group: "Kasarani Savings Circle", initials: "PO" },
  { name: "Amina Hassan", role: "Treasurer", group: "Imara Youth Initiative", initials: "AH" },
  { name: "Daniel Mwangi", role: "Member", group: "Mwea Farmers Network", initials: "DM" },
  { name: "Lucy Njeri", role: "Secretary", group: "Jirani Women Collective", initials: "LN" },
] as const;
const notifications = [
  { id: "approval", title: "Withdrawal requires approval", detail: "Kasarani Savings Circle · KES 8,500", when: "8 min ago", category: "Action needed" },
  { id: "invite", title: "New member invitation", detail: "Lucy Njeri joined the Jirani Women Collective", when: "45 min ago", category: "Membership" },
  { id: "report", title: "Monthly community report", detail: "Your October report is ready to review", when: "Yesterday", category: "Insights" },
] as const;

function Initials({ text, background = "#E8F1EE", color = "#1B5C4F", size = 44 }: {
  text: string; background?: string; color?: string; size?: number;
}) {
  return <View style={{ width: size, height: size, borderRadius: Math.round(size * .32),
    alignItems: "center", justifyContent: "center", backgroundColor: background }}>
    <NKText variant="label" style={{ color, fontSize: size < 40 ? 11 : 14 }}>{text}</NKText>
  </View>;
}
function Chip({ label, color, background }: { label: string; color?: string; background?: string }) {
  const t = useNativeKitTheme();
  return <View style={{ alignSelf: "flex-start", backgroundColor: background ?? t.colors.secondary,
    borderRadius: 99, paddingHorizontal: 10, paddingVertical: 5 }}>
    <NKText variant="caption" style={{ color: color ?? t.colors.onSecondary, fontWeight: "700", fontSize: 11 }}>{label}</NKText>
  </View>;
}
function Heading({ title, subtitle, action, onAction }: {
  title: string; subtitle?: string; action?: string; onAction?: () => void;
}) {
  const t = useNativeKitTheme();
  return <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
    <View style={{ flex: 1, gap: 2 }}>
      <NKText variant="heading">{title}</NKText>
      {subtitle ? <NKText variant="caption" tone="muted">{subtitle}</NKText> : null}
    </View>
    {action && onAction ? <Pressable onPress={onAction} accessibilityRole="button"
      style={{ flexDirection: "row", alignItems: "center", gap: 4, paddingVertical: 8, minHeight: 44 }}>
      <NKText variant="label" style={{ color: t.colors.primary }}>{action}</NKText>
      <ArrowRight size={15} color={t.colors.primary} />
    </Pressable> : null}
  </View>;
}
function GroupRow({ group, onPress }: { group: (typeof groups)[number]; onPress: () => void }) {
  const t = useNativeKitTheme();
  return <Pressable onPress={onPress} accessibilityRole="button"
    style={{ minHeight: 70, flexDirection: "row", gap: 13, alignItems: "center",
      paddingVertical: 12, borderBottomWidth: 1, borderColor: t.colors.border }}>
    <Initials text={group.initials} background={group.accent} color={group.ink} size={44} />
    <View style={{ flex: 1, gap: 4 }}>
      <NKText variant="label" numberOfLines={1}>{group.name}</NKText>
      <NKText variant="caption" tone="muted">{group.type} · {group.people} members</NKText>
    </View>
    <ChevronRight size={19} color={t.colors.muted} />
  </Pressable>;
}
function Overview({ go, preview, wide }: {
  go: (screen: Screen) => void; preview: (action: string) => void; wide: boolean;
}) {
  const t = useNativeKitTheme();
  return <View style={{ gap: 19 }}>
    <ReferencePageIntro label="UVSE / OVERVIEW" title="Good afternoon, CBO Admin"
      subtitle="Your communities, people, wallet activity and approvals at a glance."
      actionLabel="Invite member" onAction={() => go("people")} />
    <Hero onExplore={() => go("communities")} />
    <View style={{ gap: 12 }}>
      <Heading title="At a glance" subtitle="Illustrative organization data · preview only" />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
        <Metric width={wide ? "22%" : "46%"} label="Active groups" value="04"
          detail="Community networks" icon={Building2} tone="#108568" />
        <Metric width={wide ? "22%" : "46%"} label="Active members" value="325"
          detail="Across all groups" icon={UsersRound} tone="#108568" />
        <Metric width={wide ? "22%" : "46%"} label="Wallet balance" value="KES 1.24m"
          detail="Illustrative data" icon={Wallet} tone="#108568" />
        <Metric width={wide ? "22%" : "46%"} label="Pending approvals" value="03"
          detail="Review required" icon={Clock3} tone="#BA4C52" />
      </View>
    </View>
    <View style={{ flexDirection: wide ? "row" : "column", gap: 14, alignItems: "stretch" }}>
      <View style={{ flex: 1.3, minWidth: 0, gap: 12 }}>
        <Heading title="Community groups" action="View all" onAction={() => go("communities")} />
        <Card variant="outlined" style={{ borderRadius: 20 }}>
          {groups.slice(0, 3).map((group) =>
            <GroupRow key={group.initials} group={group} onPress={() => go("communities")} />)}
        </Card>
      </View>
      <View style={{ flex: 1, minWidth: 0, gap: 12 }}>
        <Heading title="Today’s focus" action="Open wallet" onAction={() => go("wallets")} />
        <Card variant="outlined" style={{ gap: 14, borderRadius: 20 }}>
          <Chip label="APPROVAL REQUIRED" color="#8F5F1A" background="#FFF0D8" />
          <NKText variant="heading">Withdrawal request</NKText>
          <NKText tone="muted">Kasarani Savings Circle has requested KES 8,500.</NKText>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}>
            <ShieldCheck size={17} color={t.colors.success} />
            <NKText variant="caption" tone="muted">One authorized reviewer required</NKText>
          </View>
          <Button onPress={() => go("wallets")}>Review request</Button>
        </Card>
        <Card variant="outlined" style={{ gap: 10, borderRadius: 20 }}>
          <NKText variant="label">Quick actions</NKText>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <Pressable onPress={() => go("people")} accessibilityRole="button"
              style={{ padding: 11, backgroundColor: t.colors.inset, borderRadius: 12, flexDirection: "row", gap: 7 }}>
              <Plus size={16} color={t.colors.primary} /><NKText variant="caption">Invite member</NKText>
            </Pressable>
            <Pressable onPress={() => preview("A report would be requested from the API")}
              accessibilityRole="button" style={{ padding: 11, backgroundColor: t.colors.inset,
                borderRadius: 12, flexDirection: "row", gap: 7 }}>
              <FileText size={16} color={t.colors.primary} /><NKText variant="caption">Report</NKText>
            </Pressable>
          </View>
        </Card>
      </View>
    </View>
    <Card variant="outlined" style={{ gap: 12, borderRadius: 20 }}>
      <Heading title="Community participation" subtitle="Illustrative membership trend · no API connection" />
      <LineChart title="Weekly participation" data={[
        { label: "Mon", value: 42 }, { label: "Tue", value: 57 }, { label: "Wed", value: 51 },
        { label: "Thu", value: 69 }, { label: "Fri", value: 63 }, { label: "Sat", value: 78 },
      ]} />
    </Card>
  </View>;
}
function Communities({ go, preview }: { go: (screen: Screen) => void; preview: (s: string) => void }) {
  const t = useNativeKitTheme();
  const [query, setQuery] = useState("");
  const filtered = groups.filter((g) => (g.name + g.type).toLowerCase().includes(query.toLowerCase()));
  return <View style={{ gap: 18 }}>
    <Heading title="Your communities" subtitle="Organize CBOs, groups and membership" action="Members"
      onAction={() => go("people")} />
    <Card variant="outlined" style={{ gap: 16, borderRadius: 20 }}>
      <View style={{ gap: 4 }}><NKText variant="heading">Umoja Community CBO</NKText>
        <NKText tone="muted">Community-based organization · Nairobi County</NKText></View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        <Chip label="Active" color="#176246" background="#DEF1E8" />
        <Chip label="4 groups" /><Chip label="325 members" />
      </View>
      <Button onPress={() => preview("Edit CBO details")}>Manage organization</Button>
    </Card>
    <View style={{ flexDirection: "row", alignItems: "center", gap: 11 }}>
      <View style={{ flex: 1, backgroundColor: t.colors.surface, borderRadius: 13,
        borderWidth: 1, borderColor: t.colors.border, paddingHorizontal: 13,
        flexDirection: "row", alignItems: "center", gap: 8, minHeight: 50 }}>
        <Search color={t.colors.muted} size={19} />
        <TextInput value={query} onChangeText={setQuery} placeholder="Search groups"
          placeholderTextColor={t.colors.muted} accessibilityLabel="Search community groups"
          style={{ flex: 1, color: t.colors.foreground, fontSize: 15 }} />
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="Create group preview"
        onPress={() => preview("Create group")} style={{ backgroundColor: t.colors.primary,
          borderRadius: 13, minHeight: 50, width: 50, alignItems: "center", justifyContent: "center" }}>
        <Plus color={t.colors.onPrimary} size={21} />
      </Pressable>
    </View>
    <Card variant="outlined" style={{ borderRadius: 20 }}>
      {filtered.length ? filtered.map(g => <GroupRow key={g.initials} group={g}
        onPress={() => preview("Open " + g.name)} />) : <StateView state="empty" />}
    </Card>
  </View>;
}
function Members({ preview }: { preview: (s: string) => void }) {
  const t = useNativeKitTheme();
  const [query, setQuery] = useState("");
  const found = people.filter(p => (p.name + p.role + p.group).toLowerCase().includes(query.toLowerCase()));
  return <View style={{ gap: 17 }}>
    <Heading title="People & membership" subtitle="Sample directory with role and group context" />
    <View style={{ flexDirection: "row", gap: 10 }}>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search people or roles"
        accessibilityLabel="Search members" placeholderTextColor={t.colors.muted}
        style={{ flex: 1, borderWidth: 1, borderColor: t.colors.border, backgroundColor: t.colors.surface,
          borderRadius: 13, paddingHorizontal: 14, minHeight: 50, color: t.colors.foreground }} />
      <Pressable onPress={() => preview("Send invitation")} accessibilityRole="button"
        style={{ backgroundColor: t.colors.primary, borderRadius: 13, paddingHorizontal: 15,
          flexDirection: "row", alignItems: "center", gap: 6 }}>
        <Plus color={t.colors.onPrimary} size={19} />
        <NKText variant="label" style={{ color: t.colors.onPrimary }}>Invite</NKText>
      </Pressable>
    </View>
    <Card variant="outlined" style={{ borderRadius: 20 }}>
      {found.length ? found.map(p => <Pressable key={p.name} onPress={() => preview("View " + p.name)}
        accessibilityRole="button" style={{ flexDirection: "row", alignItems: "center", paddingVertical: 14,
          gap: 13, borderBottomWidth: 1, borderColor: t.colors.border }}>
        <Initials text={p.initials} />
        <View style={{ flex: 1, gap: 4 }}>
          <NKText variant="label">{p.name}</NKText>
          <NKText variant="caption" tone="muted">{p.group}</NKText>
        </View>
        <Chip label={p.role} />
      </Pressable>) : <StateView state="empty" />}
    </Card>
  </View>;
}
function Wallets({ preview }: { preview: (s: string) => void }) {
  const t = useNativeKitTheme();
  const [amount, setAmount] = useState("");
  const [reviewed, setReviewed] = useState(false);
  return <View style={{ gap: 18 }}>
    <Heading title="Community wallets" subtitle="All values and requests are synthetic showcase data" />
    <View style={{ backgroundColor: "#153F43", borderRadius: 22, padding: 23, gap: 10 }}>
      <NKText style={{ color: "#C7E8DD" }}>Combined wallet balance</NKText>
      <NKText variant="display" style={{ color: "white", fontSize: 34 }}>KES 1,240,850</NKText>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <ShieldCheck color="#AEF2CC" size={16} />
        <NKText variant="caption" style={{ color: "#CFEDE0" }}>Illustrative balance · not connected to M-Pesa</NKText>
      </View>
    </View>
    <Card variant="outlined" style={{ gap: 12, borderRadius: 20 }}>
      <Heading title="Wallet overview" />
      {[["CBO operating wallet", "KES 865,000", "CBO"], ["Group savings wallets", "KES 375,850", "Groups"]]
        .map(([name, balance, kind]) => <View key={name} style={{ flexDirection: "row", alignItems: "center",
          borderBottomWidth: 1, borderColor: t.colors.border, paddingVertical: 12, gap: 12 }}>
          <View style={{ padding: 11, backgroundColor: t.colors.secondary, borderRadius: 12 }}>
            <Wallet color={t.colors.primary} size={20} />
          </View>
          <View style={{ flex: 1, gap: 4 }}>
            <NKText variant="label">{name}</NKText><NKText variant="caption" tone="muted">{kind}</NKText>
          </View>
          <NKText variant="label">{balance}</NKText>
        </View>)}
    </Card>
    <Card variant="outlined" style={{ gap: 13, borderRadius: 20 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <NKText variant="heading">Approval queue</NKText>
        <Chip label={reviewed ? "Reviewed locally" : "1 pending"} color="#8B5B1B" background="#FFF1DC" />
      </View>
      <NKText variant="label">KES 8,500 · Withdrawal</NKText>
      <NKText variant="caption" tone="muted">Kasarani Savings Circle · Requested by group treasurer</NKText>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <Clock3 size={16} color={t.colors.warning} />
        <NKText variant="caption" tone="muted">Requires an authorized approver and server confirmation</NKText>
      </View>
      <Button onPress={() => { setReviewed(true); preview("Approval review only — no money was moved or approved"); }}>
        {reviewed ? "Review preview recorded" : "Review request"}
      </Button>
    </Card>
    <Card variant="outlined" style={{ gap: 12, borderRadius: 20 }}>
      <Heading title="Transfer preview" subtitle="Demonstration only — actual fees and approval rules come from the API" />
      <NKText variant="label">Amount (KES)</NKText>
      <TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad"
        placeholder="Enter amount" placeholderTextColor={t.colors.muted}
        accessibilityLabel="Sample transfer amount in Kenyan shillings"
        style={{ minHeight: 50, borderColor: t.colors.border, borderWidth: 1,
          borderRadius: 12, paddingHorizontal: 14, color: t.colors.foreground }} />
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <NKText tone="muted">Applicable fee</NKText><NKText variant="label">Calculated by server</NKText>
      </View>
      <Button variant="secondary" onPress={() => preview("Transfer draft of KES " + (amount || "0") + " — not submitted")}>
        Preview transfer
      </Button>
    </Card>
  </View>;
}
function Inbox({ preview }: { preview: (s: string) => void }) {
  const t = useNativeKitTheme();
  const [read, setRead] = useState<string[]>([]);
  return <View style={{ gap: 16 }}>
    <Heading title="Your inbox" subtitle="Task and membership activity · preview data"
      action="Mark all read" onAction={() => setRead(notifications.map(n => n.id))} />
    <Card variant="outlined" style={{ borderRadius: 20 }}>
      {notifications.map(note => {
        const seen = read.includes(note.id);
        return <Pressable key={note.id} onPress={() => setRead(v => v.includes(note.id) ? v : [...v, note.id])}
          accessibilityRole="button" accessibilityLabel={note.title + (seen ? ", read" : ", unread")}
          style={{ flexDirection: "row", gap: 12, alignItems: "flex-start", paddingVertical: 18,
            borderBottomWidth: 1, borderColor: t.colors.border }}>
          <View style={{ backgroundColor: t.colors.secondary, padding: 10, borderRadius: 12 }}>
            <Bell size={19} color={t.colors.primary} />
          </View>
          <View style={{ flex: 1, gap: 6 }}>
            <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
              <NKText variant="label" style={{ flex: 1 }}>{note.title}</NKText>
              {!seen && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#1E9974" }} />}
            </View>
            <NKText tone="muted">{note.detail}</NKText>
            <NKText variant="caption" tone="muted">{note.when} · {note.category}</NKText>
          </View>
        </Pressable>;
      })}
    </Card>
    <Button variant="outline" onPress={() => preview("Notification preferences")}>Notification preferences</Button>
  </View>;
}
function ComponentLibrary({ palette, onPaletteChange, mode, onModeChange }: Props) {
  const [tab, setTab] = useState("foundation");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [alerts, setAlerts] = useState(true);
  const { notify } = useToast();
  return <View style={{ gap: 16 }}>
    <Heading title="NativeKit library" subtitle="Real components, meaningful states, accessible interactions" />
    <Tabs value={tab} onChange={setTab} variant="pill" items={[
      { key: "foundation", label: "Foundation" },
      { key: "essentials", label: "Essentials" }, { key: "people", label: "People & theme" },
      { key: "advanced", label: "Advanced" }, { key: "flows", label: "Workflows" },
      { key: "files", label: "Identity & files" }, { key: "patterns", label: "Patterns" },
      { key: "variants", label: "Variants" }, { key: "tree", label: "Trees" },
      { key: "charts", label: "Graphics" },
    ]} />
    {tab === "foundation" ? <GluestackGallery />
      : tab === "essentials" ? <View style={{ gap: 14 }}>
      <Card variant="outlined" style={{ gap: 14, borderRadius: 20 }}>
        <NKText variant="heading">Secure form components</NKText>
        <PasswordField label="Workspace password" value={password} onChangeText={setPassword}
          hint="Demonstration only. Values remain in local screen state." />
        <OTPInput value={otp} onChange={setOtp} />
        <SwitchField label="Email notifications" description="Controlled switch example"
          value={alerts} onValueChange={setAlerts} />
        <ProgressBar label="Onboarding preview" value={65} showValue />
        <Button onPress={() => notify({ title: "Component feedback", tone: "info",
          message: "This is an illustrative local toast — nothing was saved." })}>
          Preview feedback
        </Button>
      </Card>
      <Card variant="outlined" style={{ gap: 14, borderRadius: 20 }}>
        <NKText variant="heading">Accessible states</NKText>
        <StateView state="empty" />
        <StateView state="partial_success" />
      </Card>
    </View> : tab === "people" ? <PeopleBrandGallery palette={palette}
      onPaletteChange={onPaletteChange} mode={mode} onModeChange={onModeChange} />
      : tab === "advanced" ? <AdvancedGallery />
      : tab === "flows" ? <WorkflowGallery />
      : tab === "files" ? <IdentityFilesGallery />
      : tab === "patterns" ? <PatternGallery />
      : tab === "variants" ? <VariantsGallery />
      : tab === "tree" ? <TreeGallery />
      : <GraphicsGallery />}
  </View>;
}
function Appearance({ mode, onModeChange, palette, onPaletteChange }: Props) {
  return <View style={{ gap: 16 }}>
    <Heading title="Appearance" subtitle="Personalize the component preview" />
    <Card variant="outlined" style={{ gap: 15, borderRadius: 20 }}>
      <NKText variant="heading">Theme preference</NKText>
      <Tabs value={mode} onChange={(value) => onModeChange(value as ThemePreference)}
        variant="segmented" items={[{ key: "system", label: "System" },
          { key: "light", label: "Light" }, { key: "dark", label: "Dark" }]} />
      <NKText tone="muted">Your theme choice is kept only for this showcase session.</NKText>
    </Card>
    <PeopleBrandGallery palette={palette} onPaletteChange={onPaletteChange}
      mode={mode} onModeChange={onModeChange} />
  </View>;
}
function Workspace({ mode, onModeChange, palette, onPaletteChange }: Props) {
  const t = useNativeKitTheme(), { notify } = useToast();
  const inset = useSafeAreaInsets(), { width } = useWindowDimensions();
  const tablet = width >= 820, wide = width >= 1140;
  const [screen, setScreen] = useState<Screen>("overview");
  const [search, setSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const current = NAV.find(n => n.id === screen) ?? NAV[0];
  const preview = (action: string) => notify({ title: "Preview only",
    message: action + ". No backend request or real change occurred.", tone: "info" });
  const changeScreen = (next: Screen) => { setScreen(next); setSearch(false); };
  const mobileNav = NAV.filter(item => ["overview", "communities", "wallets", "inbox", "showcase"].includes(item.id));
  return <View style={{ flex: 1, backgroundColor: t.colors.canvas, paddingTop: inset.top }}>
    <View style={{ flex: 1, flexDirection: "row" }}>
      {tablet ? <View style={{ width: 228, backgroundColor: t.colors.surface,
        borderRightWidth: 1, borderColor: t.colors.border, padding: 14, gap: 15 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 15, paddingHorizontal: 10 }}>
          <UVSESymbol size={36} />
          <View style={{ gap: 1 }}>
            <NKText variant="heading" style={{ fontSize: 16, letterSpacing: -.4 }}>undugu vero</NKText>
            <NKText variant="caption" tone="muted">Community Platform</NKText>
          </View>
        </View>
        {[
          { label: "COMMUNITY", ids: ["overview", "communities", "people"] },
          { label: "FINANCE & ACTIVITY", ids: ["wallets", "inbox"] },
          { label: "WORKSPACE", ids: ["showcase", "settings"] },
        ].map(group => <View key={group.label} style={{ gap: 3, marginTop: 8 }}>
          <NKText variant="caption" tone="muted" style={{
            paddingHorizontal: 12, marginBottom: 5, fontWeight: "800",
            fontSize: 10, letterSpacing: 1.2,
          }}>{group.label}</NKText>
          {NAV.filter(item => group.ids.includes(item.id)).map(item => {
            const selected = screen === item.id;
            return <Pressable key={item.id} onPress={() => changeScreen(item.id)}
              accessibilityRole="button" accessibilityState={{ selected }}
              style={{ flexDirection: "row", alignItems: "center", gap: 11, minHeight: 44,
                borderRadius: 10, paddingHorizontal: 11,
                backgroundColor: selected ? t.colors.secondary : "transparent" }}>
              <StateIcon icon={item.icon} activeIcon={item.activeIcon} active={selected} size={18} />
              <NKText variant="label" style={{ fontSize: 12.5,
                color: selected ? t.colors.primary : t.colors.muted,
                fontWeight: selected ? "800" : "600" }}>{item.label}</NKText>
              {item.id === "wallets" ? <View style={{ marginLeft: "auto",
                backgroundColor: t.colors.warning + "19", borderRadius: 7,
                paddingHorizontal: 6, paddingVertical: 2 }}>
                <NKText variant="caption" style={{ color: t.colors.warning, fontSize: 10 }}>3</NKText>
              </View> : null}
            </Pressable>;
          })}
        </View>)}
        <View style={{ flex: 1 }} />
        <View style={{ borderTopWidth: 1, borderColor: t.colors.border,
          paddingTop: 15, paddingHorizontal: 4, flexDirection: "row",
          alignItems: "center", gap: 10 }}>
          <Initials text="UC" size={36} />
          <View style={{ flex: 1, gap: 2 }}>
            <NKText variant="label" style={{ fontSize: 12 }}>Umoja Community CBO</NKText>
            <NKText variant="caption" tone="muted">Preview workspace</NKText>
          </View>
          <View style={{ width: 7, height: 7, borderRadius: 7, backgroundColor: "#2BB981" }} />
        </View>
      </View> : null}
      <View style={{ flex: 1, minWidth: 0 }}>
        <View style={{ paddingHorizontal: tablet ? 27 : 17, minHeight: 64, backgroundColor: t.colors.surface,
          borderBottomWidth: 1, borderColor: t.colors.border, flexDirection: "row", alignItems: "center", gap: 12 }}>
          {!tablet ? <UVSESymbol size={38} /> : null}
          <View style={{ flex: 1, gap: 2 }}>
            <NKText variant="caption" tone="muted">{tablet ? "Workspace   /   " + current.label : "UNDUGU VERO"}</NKText>
            {!tablet ? <NKText variant="heading" style={{ fontSize: 17 }}>{current.label}</NKText> : null}
          </View>
          <Pressable onPress={() => setSearch(v => !v)} accessibilityRole="button"
            accessibilityLabel="Search workspace" style={{ minHeight: 44, minWidth: 44,
              justifyContent: "center", alignItems: "center" }}>
            <Search size={21} color={t.colors.foreground} />
          </Pressable>
          <Pressable onPress={() => changeScreen("inbox")} accessibilityRole="button"
            accessibilityLabel="Notifications" style={{ minHeight: 44, minWidth: 44,
              justifyContent: "center", alignItems: "center" }}>
            <Bell size={21} color={t.colors.foreground} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Appearance settings"
            onPress={() => changeScreen("settings")}><Initials text="GW" size={37} /></Pressable>
        </View>
        {search ? <View style={{ backgroundColor: t.colors.surface, padding: 12, borderBottomWidth: 1,
          borderColor: t.colors.border, flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Search color={t.colors.muted} size={18} />
          <TextInput value={searchTerm} onChangeText={setSearchTerm} placeholder="Find a group or person"
            accessibilityLabel="Global showcase search" placeholderTextColor={t.colors.muted}
            style={{ flex: 1, minHeight: 38, color: t.colors.foreground }} />
          <Pressable onPress={() => { setSearch(false); setSearchTerm(""); }} accessibilityLabel="Close search">
            <X size={20} color={t.colors.muted} /></Pressable>
        </View> : null}
        {search && searchTerm.trim() ? <View style={{ padding: 12, backgroundColor: t.colors.surface,
          borderBottomWidth: 1, borderColor: t.colors.border, gap: 6 }}>
          {groups.filter(g => g.name.toLowerCase().includes(searchTerm.toLowerCase())).slice(0, 3).map(g =>
            <Pressable key={g.name} onPress={() => { changeScreen("communities"); setSearchTerm(""); }}
              accessibilityRole="button" style={{ padding: 12 }}>
              <NKText variant="label">{g.name}</NKText><NKText variant="caption" tone="muted">Community group</NKText>
            </Pressable>)}
          {people.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).slice(0, 3).map(p =>
            <Pressable key={p.name} onPress={() => { changeScreen("people"); setSearchTerm(""); }}
              accessibilityRole="button" style={{ padding: 12 }}>
              <NKText variant="label">{p.name}</NKText><NKText variant="caption" tone="muted">Member</NKText>
            </Pressable>)}
        </View> : null}
        <ScrollView keyboardShouldPersistTaps="handled" style={{ flex: 1 }}
          contentContainerStyle={{ width: "100%", maxWidth: 1380, alignSelf: "center",
            padding: tablet ? 26 : 16, paddingBottom: 40, gap: 18 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Chip label="INTERACTIVE PREVIEW" color="#165C46" background="#DFF2E7" />
            <NKText variant="caption" tone="muted">Mock data · no live API</NKText>
          </View>
          {screen === "overview" ? <Overview wide={wide} go={changeScreen} preview={preview} />
            : screen === "communities" ? <Communities go={changeScreen} preview={preview} />
            : screen === "people" ? <Members preview={preview} />
            : screen === "wallets" ? <Wallets preview={preview} />
            : screen === "inbox" ? <Inbox preview={preview} />
            : screen === "showcase" ? <ComponentLibrary mode={mode} onModeChange={onModeChange}
              palette={palette} onPaletteChange={onPaletteChange} />
            : <Appearance mode={mode} onModeChange={onModeChange}
              palette={palette} onPaletteChange={onPaletteChange} />}
          <NKText variant="caption" tone="muted" style={{ textAlign: "center", paddingTop: 10 }}>
            UVSE NativeKit · design-system showcase · v0.1
          </NKText>
        </ScrollView>
      </View>
    </View>
    {!tablet ? <View style={{ backgroundColor: t.colors.surface, borderTopWidth: 1,
      borderColor: t.colors.border, paddingBottom: Math.max(inset.bottom, 8),
      flexDirection: "row", paddingHorizontal: 4, paddingTop: 5 }}>
      {mobileNav.map(item => {
        const active = screen === item.id;
        return <Pressable key={item.id} onPress={() => changeScreen(item.id)}
          accessibilityRole="tab" accessibilityState={{ selected: active }}
          style={{ flex: 1, alignItems: "center", gap: 3, paddingVertical: 7, minHeight: 54 }}>
          <View style={{ minWidth: 49, minHeight: 29, borderRadius: 11,
            backgroundColor: active ? t.colors.secondary : "transparent",
            justifyContent: "center", alignItems: "center" }}>
            <StateIcon icon={item.icon} activeIcon={item.activeIcon} active={active} size={21} />
          </View>
          <NKText variant="caption" style={{ fontSize: 10, fontWeight: active ? "700" : "500",
            color: active ? t.colors.primary : t.colors.muted }}>
            {item.id === "showcase" ? "Library" : item.label}
          </NKText>
        </Pressable>;
      })}
    </View> : null}
  </View>;
}
export default function UVSEWorkspace() {
  const [mode, setMode] = useState<ThemePreference>("system");
  const [palette, setPalette] = useState<PaletteSelection>("default");
  const [fontsLoaded, fontError] = useFonts({
    IBMPlexSans_700Bold,
    Inter_400Regular,
    Inter_600SemiBold,
    FiraCode_400Regular,
  });
  const brand = useMemo(() => makeUVSEIdentity({ name: "Undugu Vero", tagline: "Together we grow" }), []);
  const systemMode = useColorScheme();
  const dark = mode === "dark" || (mode === "system" && systemMode === "dark");
  const overrides = palette === "default" ? { colors: dark ? {
    primary: "#8FC5F2", onPrimary: "#0C2540", secondary: "#203A52",
    onSecondary: "#EDF4FC", canvas: "#0D1B2A", surface: "#14263A",
    raised: "#1B3046", inset: "#1B3046", foreground: "#EDF4FC",
    muted: "#BAC9DA", border: "#2B4158", borderStrong: "#52708C", focus: "#8FC5F2",
  } : {
    primary: "#24649A", onPrimary: "#FFFFFF", secondary: "#E8F2FC",
    onSecondary: "#24649A", canvas: "#F6F8FC", surface: "#FFFFFF",
    raised: "#FFFFFF", inset: "#F0F4F9", foreground: "#152639",
    muted: "#6D7B8D", border: "#E4EAF1", borderStrong: "#BFCFDF", focus: "#64B9F7",
  } } : undefined;
  if (!fontsLoaded && !fontError) {
    return <View style={{ flex: 1, backgroundColor: dark ? "#0D1B2A" : "#F6F8FC",
      alignItems: "center", justifyContent: "center", gap: 14 }}>
      <UVSESymbol size={60} />
      <Text style={{ fontSize: 14, color: dark ? "#EDF4FC" : "#152639" }}>
        Preparing your community workspace...
      </Text>
    </View>;
  }
  const typography = fontsLoaded ? {
    heading: "IBMPlexSans_700Bold",
    body: "Inter_400Regular",
    label: "Inter_600SemiBold",
    display: "IBMPlexSans_700Bold",
    mono: "FiraCode_400Regular",
    numeric: "FiraCode_400Regular",
  } : undefined;
  return <SafeAreaProvider>
    <NativeKitUIProvider mode={mode} palette={palette} overrides={{...overrides, typography}}>
      <BrandProvider identity={brand}>
        <Workspace mode={mode} onModeChange={setMode} palette={palette} onPaletteChange={setPalette} />
      </BrandProvider>
    </NativeKitUIProvider>
  </SafeAreaProvider>;
}
