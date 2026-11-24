import React, { useState } from "react";
import {
  Pressable, TextInput, View,
  type StyleProp, type TextInputProps, type ViewStyle,
} from "react-native";
import { useNativeKitTheme } from "../../providers/provider";
import { Input as GInput, InputField as GInputField } from "../../ui/input";
import { Switch as GSwitch } from "../../ui/switch";
import { NKText } from "../layouts/surface";
import { resolveFieldAppearance, type ComponentSize, type ComponentShape, type ComponentDensity,
  type FieldVariant, type FieldValidationState } from "../../theme/variant-contract";

export interface FieldProps extends TextInputProps {
  label: string;
  hint?: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  variant?: FieldVariant;
  size?: ComponentSize;
  shape?: ComponentShape;
  density?: ComponentDensity;
  validationState?: FieldValidationState;
}
export function TextField({
  label, hint, error, containerStyle, leading, trailing, style,
  editable = true, variant = "outline", size = "md",
  shape = "rounded", density = "comfortable", validationState,
  ...props
}: FieldProps) {
  const t=useNativeKitTheme();
  const [focused,setFocused]=useState(false);
  const state:FieldValidationState = error ? "error" : validationState ?? "default";
  const v=resolveFieldAppearance(t,{variant,size,shape,density,state,focused,disabled:!editable});
  const height = Math.max(26,v.minHeight - v.paddingVertical*2);
  const fontSize = size === "xs" || size === "sm" ? 14 : size === "xl" ? 18 : 15;
  return <View style={[{gap:6},containerStyle]}>
    <NKText variant="label">{label}</NKText>
    <GInput isDisabled={!editable} isInvalid={!!error} style={{
      flexDirection:"row",alignItems:"center",gap:t.spacing.sm,
      borderWidth:v.borderWidth,borderColor:v.borderColor,
      borderBottomWidth:v.borderBottomWidth,
      borderRadius:v.borderRadius,backgroundColor:v.backgroundColor,
      paddingHorizontal:v.paddingHorizontal,paddingVertical:v.paddingVertical,
      minHeight:v.minHeight,opacity:v.opacity,
    }}>
      {leading}
      <GInputField {...props} editable={editable}
        accessibilityLabel={props.accessibilityLabel ?? label}
        accessibilityState={{disabled:!editable}}
        onFocus={(event: Parameters<NonNullable<TextInputProps["onFocus"]>>[0])=>{setFocused(true);props.onFocus?.(event);}}
        onBlur={(event: Parameters<NonNullable<TextInputProps["onBlur"]>>[0])=>{setFocused(false);props.onBlur?.(event);}}
        placeholderTextColor={t.colors.muted}
        style={[{flex:1,minHeight:height,paddingVertical:4,fontSize,
          fontFamily:t.typography.body,color:t.colors.foreground},style]} />
      {trailing}
    </GInput>
    {error ? <NKText variant="caption" tone="danger" accessibilityRole="alert">{error}</NKText>
      : hint ? <NKText variant="caption" tone="muted">{hint}</NKText> : null}
  </View>;
}

export function PasswordField(props: Omit<FieldProps, "secureTextEntry" | "trailing">) {
  const [visible, setVisible] = useState(false);
  const t = useNativeKitTheme();
  return <TextField {...props} secureTextEntry={!visible}
    autoCapitalize="none" autoCorrect={false}
    textContentType="password"
    trailing={<Pressable accessibilityRole="button"
      accessibilityLabel={visible ? "Hide password" : "Show password"}
      accessibilityState={{ expanded: visible, disabled: props.editable === false }}
      disabled={props.editable === false}
      hitSlop={12} onPress={() => setVisible(!visible)}
      style={{minHeight:44,minWidth:44,alignItems:"center",justifyContent:"center"}}>
      <NKText variant="label" style={{ color: t.colors.primary }}>{visible ? "Hide" : "Show"}</NKText>
    </Pressable>} />;
}

export interface TOTPInputProps {
  value: string; onChange: (value: string) => void;
  length?: number; disabled?: boolean; error?: string;
  label?: string;
}
export function TOTPInput({ value, onChange, length = 6, disabled, error, label = "Verification code" }: TOTPInputProps) {
  const t = useNativeKitTheme();
  const [focused, setFocused] = useState(false);
  const safeLength = Math.min(Math.max(1, length), 12);
  const digits = value.replace(/\D/g, "").slice(0, safeLength);
  return <View style={{ gap: t.spacing.sm }}>
    <NKText variant="label">{label}</NKText>
    <View style={{ flexDirection: "row", gap: 5, position: "relative", minHeight: 48 }}>
      {Array.from({ length: safeLength }, (_, index) =>
        <View key={index} style={{
          flex: 1, minWidth: 0, minHeight: 48, alignItems: "center", justifyContent: "center",
          borderRadius: t.radius.sm, borderWidth: focused && index === digits.length ? 2 : 1,
          backgroundColor: t.colors.surface,
          borderColor: error ? t.colors.danger : focused && index === digits.length ? t.colors.focus : t.colors.borderStrong,
        }}>
          <NKText variant="heading" style={{ fontFamily: t.typography.mono }}>{digits[index] ?? ""}</NKText>
        </View>
      )}
      <TextInput accessibilityLabel={label} keyboardType="number-pad"
        autoComplete="one-time-code" textContentType="oneTimeCode"
        value={digits} onChangeText={(text) => onChange(text.replace(/\D/g, "").slice(0, safeLength))}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        editable={!disabled} maxLength={safeLength}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          color: "transparent", backgroundColor: "transparent", opacity: 0.01 }} />
    </View>
    {error ? <NKText variant="caption" tone="danger" accessibilityRole="alert">{error}</NKText> : null}
  </View>;
}

export type OTPInputProps = TOTPInputProps;
export const OTPInput = TOTPInput;

export function SwitchField({
  label, description, value, onValueChange, disabled,
}: { label: string; description?: string; value: boolean; onValueChange: (value: boolean) => void; disabled?: boolean }) {
  const t = useNativeKitTheme();
  return <View style={{ flexDirection: "row", alignItems: "center", gap: t.spacing.md, paddingVertical: t.spacing.sm }}>
    <View style={{ flex: 1 }}>
      <NKText variant="label">{label}</NKText>
      {description ? <NKText variant="caption" tone="muted">{description}</NKText> : null}
    </View>
    <GSwitch value={value} onValueChange={onValueChange} isDisabled={disabled}
      accessibilityLabel={label} accessibilityRole="switch"
      trackColor={{ false: t.colors.borderStrong, true: t.colors.primary }}
      thumbColor={t.colors.surface} />
  </View>;
}
