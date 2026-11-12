import React, { useMemo, useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { ArrowLeft, ArrowRight, Check, Search, UserRound, X } from "lucide-react-native";
import { Avatar, NKText } from "@uvse/nativekit";

const samplePeople = [
  { id: "p1", name: "Grace Wanjiku", role: "CBO Admin" },
  { id: "p2", name: "Peter Otieno", role: "Group Leader" },
  { id: "p3", name: "Amina Hassan", role: "Treasurer" },
  { id: "p4", name: "Daniel Mwangi", role: "Member" },
  { id: "p5", name: "Lucy Njeri", role: "Secretary" },
  { id: "p6", name: "Mary Atieno", role: "Member" },
] as const;
/** Local-only group creation design study; no invitations or mutations occur. */
export function GroupComposerPreview({ onBack, onPreview }: {
  onBack: () => void; onPreview: (name: string, members: readonly string[]) => void;
}) {
  const [name, setName] = useState("");
  const [query, setQuery] = useState("");
  const [step, setStep] = useState<0 | 1>(0);
  const [ids, setIds] = useState<string[]>(["p1", "p2"]);
  const selected = useMemo(() => samplePeople.filter(p => ids.includes(p.id)), [ids]);
  const filtered = samplePeople.filter(p => (p.name + p.role)
    .toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  const toggle = (id: string) => setIds(current => current.includes(id)
    ? current.filter(value => value !== id) : [...current, id]);
  const next = () => step === 0 ? setStep(1) :
    onPreview(name.trim(), selected.map(person => person.name));
  const enabled = step === 0 ? !!name.trim() : !!selected.length;
  return <View style={{ borderRadius: 26, overflow: "hidden",
    backgroundColor: "#F2673D", position: "relative", minHeight: 660 }}>
    <View pointerEvents="none" style={{ position: "absolute", top: -60, right: -80,
      width: 210, height: 210, borderRadius: 105, backgroundColor: "#F4A0AF" }} />
    <View pointerEvents="none" style={{ position: "absolute", top: 72, right: -30,
      width: 100, height: 100, borderRadius: 50, backgroundColor: "#25C973" }} />
    <View pointerEvents="none" style={{ position: "absolute", top: 193, left: -42,
      width: 110, height: 110, borderRadius: 55, backgroundColor: "#2DC973" }} />
    <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 22, gap: 18 }}>
      <View style={{ flexDirection: "row", alignItems: "center",
        justifyContent: "space-between" }}>
        <Pressable onPress={() => step ? setStep(0) : onBack()} accessibilityRole="button"
          accessibilityLabel="Back" style={{ width: 44, height: 44, justifyContent: "center" }}>
          <ArrowLeft size={23} color="#FFFFFF" />
        </Pressable>
        <NKText variant="heading" style={{ color: "#FFFFFF" }}>New Group</NKText>
        <NKText variant="caption" style={{ color: "#FFFFFF" }}>{step + 1}/2</NKText>
      </View>
      {step === 0 ? <View style={{ alignItems: "center", gap: 9, paddingVertical: 12 }}>
        <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: "#222425",
          justifyContent: "center", alignItems: "center", borderWidth: 3, borderColor: "#FFB49B" }}>
          <UserRound size={32} color="#FFFFFF" />
        </View>
        <NKText variant="heading" style={{ color: "#222425" }}>Group details</NKText>
        <NKText style={{ color: "#222425", textAlign: "center" }}>
          Name your group and invite participants.
        </NKText>
      </View> : <NKText variant="heading" style={{ color: "#FFFFFF", paddingVertical: 14 }}>
        Choose participants
      </NKText>}
    </View>
    <View style={{ backgroundColor: "#222425", borderTopLeftRadius: 27,
      borderTopRightRadius: 27, padding: 18, gap: 16, flex: 1 }}>
      <View style={{ gap: 7 }}>
        <NKText variant="label" style={{ color: "#FFFFFF" }}>Group name</NKText>
        <TextInput value={name} onChangeText={setName}
          placeholder="e.g. Kasarani Savings Circle"
          placeholderTextColor="#B0B2B3" accessibilityLabel="Group name"
          style={{ color: "#FFFFFF", backgroundColor: "#111313",
            minHeight: 50, borderRadius: 16, paddingHorizontal: 14, fontSize: 15 }} />
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <NKText variant="heading" style={{ color: "#FFFFFF", fontSize: 20 }}>Participants</NKText>
        <View style={{ borderRadius: 12, backgroundColor: "#FFCB35",
          paddingVertical: 3, paddingHorizontal: 9 }}>
          <NKText variant="numeric" style={{ fontSize: 12, color: "#222425" }}>{selected.length}</NKText>
        </View>
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
        {selected.map(person => <View key={person.id}
          style={{ width: 66, alignItems: "center", gap: 4 }}>
          <View style={{ borderWidth: 2, borderColor: "#FFC64C",
            borderRadius: 30, padding: 3 }}>
            <Avatar name={person.name} size={46} />
            <Pressable onPress={() => toggle(person.id)}
              accessibilityRole="button" accessibilityLabel={"Remove " + person.name}
              style={{ position: "absolute", top: -6, right: -7,
                borderRadius: 10, backgroundColor: "#F2673D", padding: 2 }}>
              <X size={14} color="#FFFFFF" />
            </Pressable>
          </View>
          <NKText variant="caption" numberOfLines={1}
            style={{ color: "#FFFFFF", fontSize: 10 }}>{person.name.split(" ")[0]}</NKText>
        </View>)}
      </View>
      {step === 1 ? <View style={{ gap: 9 }}>
        <View style={{ backgroundColor: "#131515", borderRadius: 13,
          flexDirection: "row", alignItems: "center", paddingHorizontal: 12 }}>
          <Search color="#CCCCCC" size={18} />
          <TextInput value={query} onChangeText={setQuery}
            accessibilityLabel="Search participants"
            placeholder="Search members" placeholderTextColor="#B0B2B3"
            style={{ flex: 1, marginLeft: 9, minHeight: 48, color: "#FFFFFF" }} />
        </View>
        {filtered.map(person => {
          const checked = ids.includes(person.id);
          return <Pressable key={person.id} onPress={() => toggle(person.id)}
            accessibilityRole="checkbox" accessibilityState={{ checked }}
            accessibilityLabel={person.name}
            style={{ flexDirection: "row", gap: 11, alignItems: "center",
              minHeight: 57, borderBottomWidth: 1, borderColor: "#424547" }}>
            <Avatar name={person.name} size={40} />
            <View style={{ flex: 1, gap: 2 }}>
              <NKText variant="label" style={{ color: "#FFFFFF" }}>{person.name}</NKText>
              <NKText variant="caption" style={{ color: "#B9BEC1" }}>{person.role}</NKText>
            </View>
            <View style={{ width: 25, height: 25, borderRadius: 13,
              alignItems: "center", justifyContent: "center", borderWidth: 2,
              borderColor: checked ? "#F2673D" : "#888888",
              backgroundColor: checked ? "#F2673D" : "transparent" }}>
              {checked ? <Check size={16} color="#FFFFFF" /> : null}
            </View>
          </Pressable>;
        })}
      </View> : <Pressable onPress={() => setStep(1)}
        accessibilityRole="button" accessibilityLabel="Manage participants"
        style={{ alignSelf: "flex-start", borderRadius: 13,
          borderWidth: 1, borderColor: "#727575", padding: 12 }}>
        <NKText variant="label" style={{ color: "#FFFFFF" }}>Manage participants</NKText>
      </Pressable>}
      <Pressable onPress={next} disabled={!enabled}
        accessibilityRole="button"
        accessibilityLabel={step ? "Preview group creation" : "Next step"}
        accessibilityState={{ disabled: !enabled }}
        style={{ alignSelf: "flex-end", width: 60, height: 60,
          borderRadius: 30, backgroundColor: "#F2673D",
          alignItems: "center", justifyContent: "center", opacity: enabled ? 1 : 0.4,
          marginTop: "auto" }}>
        <ArrowRight size={26} color="#FFFFFF" />
      </Pressable>
    </View>
  </View>;
}
