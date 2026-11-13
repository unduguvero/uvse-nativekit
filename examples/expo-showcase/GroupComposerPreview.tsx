import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, TextInput, View } from "react-native";
import { ArrowLeft, ArrowRight, Check, Search, UserRound, X } from "lucide-react-native";
import { Avatar, NKText, useNativeKitTheme, mixHex } from "@uvse/nativekit";

const samplePeople = [
  { id: "p1", name: "Grace Wanjiku", role: "CBO Admin" },
  { id: "p2", name: "Peter Otieno", role: "Group Leader" },
  { id: "p3", name: "Amina Hassan", role: "Treasurer" },
  { id: "p4", name: "Daniel Mwangi", role: "Member" },
  { id: "p5", name: "Lucy Njeri", role: "Secretary" },
  { id: "p6", name: "Mary Atieno", role: "Member" },
] as const;

/** Local-only group composition preview. Nothing is invited or persisted. */
export function GroupComposerPreview({ onBack, onPreview }: {
  onBack: () => void;
  onPreview: (name: string, members: readonly string[]) => void;
}) {
  const t = useNativeKitTheme();
  const c = t.colors;
  const [name, setName] = useState("");
  const [query, setQuery] = useState("");
  const [step, setStep] = useState<0 | 1>(0);
  const [ids, setIds] = useState<string[]>(["p1", "p2"]);
  const selected = useMemo(() => samplePeople.filter(p => ids.includes(p.id)), [ids]);
  const filtered = samplePeople.filter(p =>
    (p.name + p.role).toLowerCase().includes(query.trim().toLowerCase()));
  const toggle = (id: string) => setIds(current =>
    current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
  const advance = () => step === 0 ? setStep(1) :
    onPreview(name.trim(), selected.map(person => person.name));
  const enabled = step === 0 ? !!name.trim() : !!selected.length;
  const headerSpot = mixHex(c.primary, c.focus, 0.38);

  return <View style={{
    borderRadius: 26, overflow: "hidden", backgroundColor: c.surface,
    borderWidth: 1, borderColor: c.border,
  }}>
    <View style={{ backgroundColor: c.primary, position: "relative", overflow: "hidden",
      paddingHorizontal: 20, paddingTop: 16, paddingBottom: 25, gap: 18 }}>
      <View pointerEvents="none" style={{ position: "absolute", top: -65, right: -60,
        width: 195, height: 195, borderRadius: 100, backgroundColor: headerSpot, opacity: 0.25 }} />
      <View pointerEvents="none" style={{ position: "absolute", bottom: -58, left: -28,
        width: 110, height: 110, borderRadius: 55,
        backgroundColor: mixHex(c.primary, c.secondary, 0.38) }} />
      <View style={{ flexDirection: "row", alignItems: "center",
        justifyContent: "space-between" }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back"
          onPress={() => step ? setStep(0) : onBack()}
          style={{ minHeight: 44, minWidth: 44, justifyContent: "center" }}>
          <ArrowLeft size={23} color={c.onPrimary} />
        </Pressable>
        <NKText variant="heading" style={{ color: c.onPrimary }}>New Group</NKText>
        <NKText variant="numeric" style={{ color: c.onPrimary }}>{step + 1}/2</NKText>
      </View>
      <View style={{ alignItems: "center", gap: 9, paddingVertical: 10 }}>
        <View style={{ width: 80, height: 80, borderRadius: 40,
          backgroundColor: mixHex(c.primary, c.foreground, 0.20),
          alignItems: "center", justifyContent: "center",
          borderWidth: 2, borderColor: c.onPrimary }}>
          <UserRound size={31} color={c.onPrimary} />
        </View>
        <NKText variant="heading" style={{ color: c.onPrimary }}>
          {step === 0 ? "Group details" : "Choose participants"}
        </NKText>
        <NKText style={{ color: c.onPrimary, textAlign: "center" }}>
          {step === 0 ? "Name your group and invite participants." :
            "Select members for this sample group."}
        </NKText>
      </View>
    </View>

    <View style={{ backgroundColor: c.surface, padding: 18, gap: 17 }}>
      <View style={{ gap: 7 }}>
        <NKText variant="label">Group name</NKText>
        <TextInput value={name} onChangeText={setName}
          accessibilityLabel="Group name" placeholder="e.g. Kasarani Savings Circle"
          placeholderTextColor={c.muted}
          style={{ backgroundColor: c.inset, color: c.foreground,
            borderColor: c.border, borderWidth: 1, minHeight: 50,
            borderRadius: 14, paddingHorizontal: 14, fontSize: 15 }} />
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <NKText variant="heading" style={{ fontSize: 20 }}>Participants</NKText>
        <View style={{ borderRadius: 12, backgroundColor: c.secondary,
          paddingVertical: 4, paddingHorizontal: 10 }}>
          <NKText variant="numeric" style={{ fontSize: 12,
            color: c.onSecondary }}>{selected.length}</NKText>
        </View>
      </View>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
        {selected.map(person => <View key={person.id}
          style={{ width: 67, alignItems: "center", gap: 4 }}>
          <View style={{ borderWidth: 2, borderColor: c.focus,
            borderRadius: 30, padding: 3 }}>
            <Avatar name={person.name} size={46} />
            <Pressable onPress={() => toggle(person.id)}
              accessibilityRole="button" accessibilityLabel={"Remove " + person.name}
              style={{ position: "absolute", top: -10, right: -10, minWidth: 28,
                minHeight: 28, alignItems: "center", justifyContent: "center",
                borderRadius: 14, backgroundColor: c.primary }}>
              <X size={16} color={c.onPrimary} />
            </Pressable>
          </View>
          <NKText variant="caption" numberOfLines={1} style={{ fontSize: 10 }}>
            {person.name.split(" ")[0]}
          </NKText>
        </View>)}
      </View>

      {step === 1 ? <View style={{ gap: 9 }}>
        <View style={{ backgroundColor: c.inset, borderRadius: 13,
          flexDirection: "row", alignItems: "center", paddingHorizontal: 12 }}>
          <Search color={c.muted} size={18} />
          <TextInput value={query} onChangeText={setQuery}
            accessibilityLabel="Search participants" placeholder="Search members"
            placeholderTextColor={c.muted}
            style={{ flex: 1, marginLeft: 9, minHeight: 48, color: c.foreground }} />
        </View>
        <ScrollView nestedScrollEnabled keyboardShouldPersistTaps="handled"
          style={{ maxHeight: 285 }} contentContainerStyle={{ gap: 2 }}>
          {filtered.map(person => {
            const checked = ids.includes(person.id);
            return <Pressable key={person.id} onPress={() => toggle(person.id)}
              accessibilityRole="checkbox" accessibilityState={{ checked }}
              accessibilityLabel={person.name}
              style={{ flexDirection: "row", gap: 11, alignItems: "center",
                minHeight: 57, borderBottomWidth: 1, borderColor: c.border }}>
              <Avatar name={person.name} size={40} />
              <View style={{ flex: 1, gap: 2 }}>
                <NKText variant="label">{person.name}</NKText>
                <NKText variant="caption" tone="muted">{person.role}</NKText>
              </View>
              <View style={{ width: 27, height: 27, borderRadius: 14,
                alignItems: "center", justifyContent: "center",
                borderWidth: 2, borderColor: checked ? c.primary : c.borderStrong,
                backgroundColor: checked ? c.primary : c.inset }}>
                {checked ? <Check size={16} color={c.onPrimary} /> : null}
              </View>
            </Pressable>;
          })}
          {filtered.length === 0 ?
            <NKText tone="muted">No members match the search.</NKText> : null}
        </ScrollView>
      </View> : <Pressable onPress={() => setStep(1)}
        accessibilityRole="button" accessibilityLabel="Manage participants"
        style={{ alignSelf: "flex-start", minHeight: 44, borderRadius: 13,
          borderWidth: 1, borderColor: c.border, padding: 12 }}>
        <NKText variant="label">Manage participants</NKText>
      </Pressable>}

      <Pressable onPress={advance} disabled={!enabled}
        accessibilityRole="button"
        accessibilityLabel={step ? "Preview group creation" : "Next step"}
        accessibilityState={{ disabled: !enabled }}
        style={{ alignSelf: "flex-end", width: 60, height: 60, borderRadius: 30,
          backgroundColor: c.primary, alignItems: "center",
          justifyContent: "center", opacity: enabled ? 1 : 0.4 }}>
        <ArrowRight size={26} color={c.onPrimary} />
      </Pressable>
      <NKText variant="caption" tone="muted" style={{ textAlign: "center" }}>
        Preview only. No group or membership records are changed.
      </NKText>
    </View>
  </View>;
}
