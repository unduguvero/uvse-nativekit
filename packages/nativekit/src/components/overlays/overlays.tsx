import React from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  View,
  type DimensionValue,
} from "react-native";
import {
  SafeAreaProvider,
  initialWindowMetrics,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Button } from "../buttons/button";
import { useNativeKitTheme } from "../../providers/provider";
import { NKText, Surface } from "../layouts/surface";
import type { ComponentDensity } from "../../theme/variant-contract";

export type DialogVariant = "confirm" | "alert" | "destructive" | "form";
export type DialogSize = "sm" | "md" | "lg";
export function Dialog({
  visible,title,message,onClose,onConfirm,confirmLabel="Confirm",
  cancelLabel="Cancel",destructive=false,children,
  variant="confirm",size="md",density="comfortable",busy=false,dismissible=true,
  hideCancel=false,
}: {
  visible:boolean; title:string; message?:string; onClose:()=>void;
  onConfirm?:()=>void; confirmLabel?:string; cancelLabel?:string;
  destructive?:boolean; children?:React.ReactNode;
  variant?:DialogVariant; size?:DialogSize; density?:ComponentDensity;
  busy?:boolean; dismissible?:boolean; hideCancel?:boolean;
}) {
  const t=useNativeKitTheme();
  const destructiveAction=destructive||variant==="destructive";
  const width=size==="sm"?360:size==="lg"?680:520;
  const gap=density==="compact"?t.spacing.sm:density==="spacious"?t.spacing.xl:t.spacing.lg;
  return <Modal visible={visible} transparent animationType="fade"
    onRequestClose={()=>{if(dismissible&&!busy)onClose();}}>
    <View style={{flex:1,justifyContent:"center",padding:t.spacing.md,
      backgroundColor:t.colors.overlay}}>
      <Pressable accessibilityLabel="Dismiss dialog background"
        onPress={()=>{if(dismissible&&!busy)onClose();}}
        style={{position:"absolute",top:0,bottom:0,left:0,right:0}} />
      <Surface level="floating" accessibilityViewIsModal
        style={{width:"100%",maxWidth:width,alignSelf:"center",
          gap,maxHeight:"90%"}}>
        <View style={{gap:t.spacing.sm}}>
          <NKText variant="heading">{title}</NKText>
          {message?<NKText tone="muted">{message}</NKText>:null}
        </View>
        {children}
        <View style={{flexDirection:"row",justifyContent:"flex-end",
          flexWrap:"wrap",gap:t.spacing.sm}}>
          {!hideCancel&&variant!=="alert"?<Button variant="outline"
            disabled={busy} onPress={onClose}>{cancelLabel}</Button>:null}
          {onConfirm?<Button variant={destructiveAction?"destructive":"primary"}
            loading={busy} onPress={onConfirm}>{confirmLabel}</Button>:null}
          {variant==="alert"&&!onConfirm?<Button onPress={onClose}>Close</Button>:null}
        </View>
      </Surface>
    </View>
  </Modal>;
}
export type BottomSheetSize = "auto" | "half" | "large" | "full";
export function BottomSheet({
  visible,title,onClose,children,size="auto",dismissible=true,footer,
}: {
  visible:boolean;title?:string;onClose:()=>void;children:React.ReactNode;
  size?:BottomSheetSize;dismissible?:boolean;footer?:React.ReactNode;
}) {
  const keyboardVisible = React.useRef(false);
  const keyboardHiddenAt = React.useRef(0);

  React.useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      keyboardVisible.current = true;
    });
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      keyboardVisible.current = false;
      keyboardHiddenAt.current = Date.now();
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return <Modal visible={visible} transparent animationType="slide"
    onShow={() => Keyboard.dismiss()}
    onRequestClose={() => {
      if (keyboardVisible.current || Date.now() - keyboardHiddenAt.current < 500) {
        Keyboard.dismiss();
        return;
      }
      if (dismissible) onClose();
    }}>
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}
    >
      <SafeAreaProvider style={{ flex: 1 }} initialMetrics={initialWindowMetrics}>
        <BottomSheetContent
          title={title}
          onClose={onClose}
          children={children}
          size={size}
          dismissible={dismissible}
          footer={footer}
        />
      </SafeAreaProvider>
    </KeyboardAvoidingView>
  </Modal>;
}

function BottomSheetContent({
  title,onClose,children,size,dismissible,footer,
}: {
  title?:string;onClose:()=>void;children:React.ReactNode;
  size:BottomSheetSize;dismissible:boolean;footer?:React.ReactNode;
}) {
  const t=useNativeKitTheme();
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(
    insets.bottom,
    initialWindowMetrics?.insets.bottom ?? 0,
  );
  const footerBottomGap = 16;
  const maxHeight:DimensionValue=size==="half"?"50%":size==="large"?"75%"
    :size==="full"?"100%":"85%";
  return (
    <View style={{flex:1,justifyContent:"flex-end",backgroundColor:t.colors.overlay}}>
      <Pressable style={{flex:1}} accessibilityLabel="Dismiss sheet background"
        onPress={()=>{if(dismissible)onClose();}} />
      <Surface level="floating" radius="xl" style={{
        borderBottomLeftRadius:0,borderBottomRightRadius:0,
        gap:t.spacing.md,paddingBottom:bottomInset+footerBottomGap,maxHeight,flexShrink:1,
      }}>
        <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center"}}>
          {title?<NKText variant="heading">{title}</NKText>:<View/>}
          {dismissible?<Pressable onPress={onClose} accessibilityRole="button"
            accessibilityLabel="Close sheet" hitSlop={12}>
            <NKText variant="heading" tone="muted">×</NKText>
          </Pressable>:null}
        </View>
        <ScrollView
          style={{flexShrink:1}}
          contentContainerStyle={{gap:t.spacing.md}}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled
        >
          {children}
        </ScrollView>
        {footer}
      </Surface>
    </View>
  );
}
