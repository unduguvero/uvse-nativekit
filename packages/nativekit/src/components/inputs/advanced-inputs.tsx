import React, { useMemo, useState } from "react";
import {
  FlatList, Modal, Pressable, TextInput, View,
  type ListRenderItemInfo, type StyleProp, type ViewStyle,
} from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText } from "../layouts/surface";
import { TextField } from "./inputs";
import { filterChoices, normalizeDecimalInput, normalizeDateInput, normalizeTimeInput } from "../../utils/form-utils";
import type { Choice } from "./choices";

export interface SelectFieldProps {
  label: string;
  options: readonly Choice[];
  value: string | null;
  onChange: (next: string | null) => void;
  placeholder?: string;
  searchable?: boolean;
  clearable?: boolean;
  disabled?: boolean;
  error?: string;
}
export function SelectField({
  label, options, value, onChange, placeholder = "Select an option",
  searchable = true, clearable = false, disabled, error,
}: SelectFieldProps) {
  const t = useNativeKitTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => filterChoices(options, query), [options, query]);
  const selected = options.find((o) => o.value === value);
  return <View style={{ gap: 6 }}>
    <NKText variant="label">{label}</NKText>
    <Pressable disabled={disabled} accessibilityRole="button"
      accessibilityLabel={label + ": " + (selected?.label ?? placeholder)}
      accessibilityState={{ disabled, expanded: open }} onPress={() => { setQuery(""); setOpen(true); }}
      style={{ minHeight: 48, flexDirection: "row", alignItems: "center", padding: t.spacing.md,
        borderWidth: 1, borderRadius: t.radius.md, borderColor: error ? t.colors.danger : t.colors.borderStrong,
        backgroundColor: t.colors.surface, opacity: disabled ? 0.5 : 1 }}>
      <NKText style={{ flex: 1 }} tone={selected ? "default" : "muted"}>{selected?.label ?? placeholder}</NKText>
      <NKText tone="muted">⌄</NKText>
    </Pressable>
    {error ? <NKText variant="caption" tone="danger">{error}</NKText> : null}
    <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
      <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: t.colors.overlay }}>
        <Pressable onPress={() => setOpen(false)} accessibilityLabel="Dismiss choices" style={{ flex: 1 }} />
        <View style={{ maxHeight: "80%", backgroundColor: t.colors.surface,
          borderTopLeftRadius: t.radius.xl, borderTopRightRadius: t.radius.xl,
          padding: t.spacing.lg, gap: t.spacing.md }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <NKText variant="heading">{label}</NKText>
            <Pressable accessibilityRole="button" accessibilityLabel="Close choices" onPress={() => setOpen(false)}>
              <NKText variant="label" style={{ color: t.colors.primary }}>Done</NKText>
            </Pressable>
          </View>
          {searchable ? <TextField label="Search choices" value={query} onChangeText={setQuery}
            autoCorrect={false} autoCapitalize="none" /> : null}
          {clearable && value !== null ? <Pressable accessibilityRole="button" onPress={() => {
            onChange(null); setOpen(false);
          }} style={{ paddingVertical: t.spacing.sm }}>
            <NKText style={{ color: t.colors.primary }}>Clear selection</NKText>
          </Pressable> : null}
          <FlatList<Choice> keyboardShouldPersistTaps="handled" data={filtered}
            keyExtractor={(item) => item.value}
            ListEmptyComponent={<NKText tone="muted">No matching options</NKText>}
            renderItem={({ item }: ListRenderItemInfo<Choice>) => <Pressable accessibilityRole="radio"
              accessibilityState={{ selected: item.value === value, disabled: item.disabled }}
              disabled={item.disabled} onPress={() => { onChange(item.value); setOpen(false); }}
              style={{ minHeight: 48, paddingVertical: 10, flexDirection: "row",
                alignItems: "center", borderBottomWidth: 1, borderColor: t.colors.border, gap: 12 }}>
              <View style={{ flex: 1 }}>
                <NKText>{item.label}</NKText>
                {item.description ? <NKText tone="muted" variant="caption">{item.description}</NKText> : null}
              </View>
              {item.value === value ? <NKText tone="success">✓</NKText> : null}
            </Pressable>} />
        </View>
      </View>
    </Modal>
  </View>;
}

export function MultiSelectField({ label, options, values, onChange, placeholder = "Choose options",
  disabled, maxSelected, error }: {
  label: string; options: readonly Choice[]; values: readonly string[];
  onChange: (values: string[]) => void; placeholder?: string;
  disabled?: boolean; maxSelected?: number; error?: string;
}) {
  const t = useNativeKitTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => filterChoices(options, query), [options, query]);
  const toggle = (key: string) => {
    if (values.includes(key)) onChange(values.filter((id) => id !== key));
    else if (maxSelected === undefined || values.length < maxSelected) onChange([...values, key]);
  };
  return <View style={{ gap: 6 }}>
    <NKText variant="label">{label}</NKText>
    <Pressable disabled={disabled} accessibilityRole="button"
      accessibilityState={{ expanded: open, disabled }} accessibilityLabel={label + ": " + values.length + " selected"}
      onPress={() => { setQuery(""); setOpen(true); }}
      style={{ minHeight: 48, backgroundColor: t.colors.surface, padding: t.spacing.md,
        borderWidth: 1, borderColor: error ? t.colors.danger : t.colors.borderStrong,
        borderRadius: t.radius.md, opacity: disabled ? 0.5 : 1 }}>
      <NKText tone={values.length ? "default" : "muted"}>
        {values.length ? values.map((v) => options.find((o) => o.value === v)?.label ?? v).join(", ") : placeholder}
      </NKText>
    </Pressable>
    {error ? <NKText variant="caption" tone="danger">{error}</NKText> : null}
    <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
      <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: t.colors.overlay }}>
        <Pressable style={{ flex: 1 }} onPress={() => setOpen(false)} accessibilityLabel="Dismiss choices" />
        <View style={{ backgroundColor: t.colors.surface, maxHeight: "80%", padding: t.spacing.lg,
          borderTopLeftRadius: t.radius.xl, borderTopRightRadius: t.radius.xl, gap: 12 }}>
          <NKText variant="heading">{label} ({values.length})</NKText>
          <TextField label="Search choices" value={query} onChangeText={setQuery} />
          <FlatList<Choice> data={filtered} keyExtractor={(item) => item.value}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<NKText tone="muted">No matching options</NKText>}
            renderItem={({ item }: ListRenderItemInfo<Choice>) => {
              const checked = values.includes(item.value);
              const disabledChoice = item.disabled || (!checked && maxSelected !== undefined && values.length >= maxSelected);
              return <Pressable accessibilityRole="checkbox"
                accessibilityState={{ checked, disabled: disabledChoice }}
                disabled={disabledChoice} onPress={() => toggle(item.value)}
                style={{ minHeight: 48, flexDirection: "row", alignItems: "center", paddingVertical: 10,
                  borderBottomWidth: 1, borderColor: t.colors.border, gap: 12,
                  opacity: disabledChoice ? 0.5 : 1 }}>
                <NKText style={{ flex: 1 }}>{item.label}</NKText>
                <NKText tone={checked ? "success" : "muted"}>{checked ? "☑" : "□"}</NKText>
              </Pressable>;
            }} />
          <Pressable accessibilityRole="button" onPress={() => setOpen(false)}
            style={{ alignSelf: "flex-end", padding: t.spacing.sm }}>
            <NKText variant="label" style={{ color: t.colors.primary }}>Done</NKText>
          </Pressable>
        </View>
      </View>
    </Modal>
  </View>;
}

export function NumberField({
  label, value, onChange, precision = 0, allowNegative = false, error, ...props
}: {
  label: string; value: string; onChange: (value: string) => void;
  precision?: number; allowNegative?: boolean; error?: string;
} & Omit<
  React.ComponentProps<typeof TextField>,
  "value" | "onChange" | "onChangeText" | "label" | "error"
>) {
  return <TextField {...props} label={label} value={value}
    keyboardType={precision > 0 ? "decimal-pad" : "number-pad"} error={error}
    onChangeText={(text) => onChange(normalizeDecimalInput(text, precision, allowNegative))} />;
}
/** Monetary values remain decimal strings; the host determines currency rounding/settlement. */
export function CurrencyField({ currency = "KES", precision = 2, ...props }:
  React.ComponentProps<typeof NumberField> & { currency?: string }) {
  return <NumberField {...props} precision={precision}
    leading={<NKText tone="muted" variant="label">{currency}</NKText>} />;
}
/** Platform picker UI is injected by consumer; no hard Expo dependency. */
export function DatePickerField({ label, value, onChange, onOpen, error, minimum, maximum }: {
  label: string; value: string | null; onChange: (value: string | null) => void;
  onOpen: (current: string | null, commit: (next: string | null) => void) => void;
  error?: string; minimum?: string; maximum?: string;
}) {
  const t = useNativeKitTheme();
  const commit = (next: string | null) => {
    if (next === null) { onChange(null); return; }
    const valid = normalizeDateInput(next);
    if (valid && (!minimum || valid >= minimum) && (!maximum || valid <= maximum)) onChange(valid);
  };
  return <View style={{ gap: 6 }}>
    <NKText variant="label">{label}</NKText>
    <Pressable accessibilityRole="button" accessibilityLabel={label + ": " + (value ?? "Not selected")}
      onPress={() => onOpen(value, commit)} style={{ padding: t.spacing.md, minHeight: 48,
        borderRadius: t.radius.md, borderWidth: 1, borderColor: error ? t.colors.danger : t.colors.borderStrong,
        backgroundColor: t.colors.surface, justifyContent: "center" }}>
      <NKText tone={value ? "default" : "muted"}>{value ?? "Choose date"}</NKText>
    </Pressable>
    {error ? <NKText variant="caption" tone="danger">{error}</NKText> : null}
  </View>;
}
export function TimePickerField({ label, value, onChange, onOpen, error }: {
  label: string; value: string | null; onChange: (value: string | null) => void;
  onOpen: (current: string | null, commit: (next: string | null) => void) => void;
  error?: string;
}) {
  const t = useNativeKitTheme();
  const commit = (next: string | null) => {
    if (next === null) onChange(null);
    else { const valid = normalizeTimeInput(next); if (valid) onChange(valid); }
  };
  return <View style={{ gap: 6 }}>
    <NKText variant="label">{label}</NKText>
    <Pressable accessibilityRole="button" accessibilityLabel={label + ": " + (value ?? "Not selected")}
      onPress={() => onOpen(value, commit)} style={{ padding: t.spacing.md, minHeight: 48,
        borderRadius: t.radius.md, borderWidth: 1, borderColor: error ? t.colors.danger : t.colors.borderStrong,
        backgroundColor: t.colors.surface, justifyContent: "center" }}>
      <NKText tone={value ? "default" : "muted"}>{value ?? "Choose time"}</NKText>
    </Pressable>
    {error ? <NKText variant="caption" tone="danger">{error}</NKText> : null}
  </View>;
}
