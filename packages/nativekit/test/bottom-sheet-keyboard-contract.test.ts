import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = readFileSync(
  new URL("../src/components/overlays/overlays.tsx", import.meta.url),
  "utf8",
);

test("BottomSheet dismisses the Android keyboard after its modal appears", () => {
  const bottomSheet = source.slice(source.indexOf("export function BottomSheet"));

  assert.match(source, /import \{[^}]*Keyboard[^}]*\} from "react-native"/);
  assert.match(bottomSheet, /<Modal visible=\{visible\} transparent animationType="slide"\s+onShow=\{\(\) => Keyboard\.dismiss\(\)\}/);
});

test("Android Back dismisses the keyboard before closing the sheet", () => {
  const bottomSheet = source.slice(source.indexOf("export function BottomSheet"));

  assert.match(bottomSheet, /keyboardVisible\.current = true/);
  assert.match(bottomSheet, /keyboardDidHide[\s\S]*keyboardVisible\.current = false[\s\S]*keyboardHiddenAt\.current = Date\.now\(\)/);
  assert.match(
    bottomSheet,
    /onRequestClose=\{\(\) => \{\s*if \(keyboardVisible\.current \|\| Date\.now\(\) - keyboardHiddenAt\.current < 500\) \{\s*Keyboard\.dismiss\(\);\s*return;\s*\}\s*if \(dismissible\) onClose\(\);?\s*\}\}/,
  );
});

test("BottomSheet keeps its footer above the keyboard on iOS and Android", () => {
  const bottomSheet = source.slice(source.indexOf("export function BottomSheet"));

  assert.match(source, /import \{[^}]*KeyboardAvoidingView[^}]*Platform[^}]*\} from "react-native"/);
  assert.match(
    bottomSheet,
    /<KeyboardAvoidingView\s+style=\{\{\s*flex:\s*1\s*\}\}\s+behavior=\{Platform\.OS === "ios" \? "padding" : "height"\}\s+keyboardVerticalOffset=\{0\}/,
  );
  assert.match(bottomSheet, /<\/KeyboardAvoidingView>/);
});

test("BottomSheet scrolls its body while keeping the footer outside the scroll area", () => {
  const bottomSheetContent = source.slice(source.indexOf("function BottomSheetContent"));

  assert.match(source, /import \{[^}]*ScrollView[^}]*\} from "react-native"/);
  assert.match(bottomSheetContent, /<ScrollView[^>]*keyboardShouldPersistTaps="handled"[^>]*nestedScrollEnabled/);
  const bodyEnd = bottomSheetContent.indexOf("</ScrollView>");
  const footer = bottomSheetContent.indexOf("{footer}");
  assert.ok(bodyEnd >= 0 && footer > bodyEnd, "footer must follow the scrollable sheet body");
  assert.match(bottomSheetContent, /flexShrink:\s*1/);
});

test("BottomSheet keeps its footer above the device navigation inset", () => {
  const bottomSheet = source.slice(source.indexOf("export function BottomSheet"));
  const bottomSheetContent = source.slice(source.indexOf("function BottomSheetContent"));

  assert.match(source, /import \{[^}]*SafeAreaProvider[^}]*initialWindowMetrics[^}]*useSafeAreaInsets[^}]*\} from "react-native-safe-area-context"/);
  assert.match(bottomSheet, /<SafeAreaProvider[^>]*initialMetrics=\{initialWindowMetrics\}/s);
  assert.match(bottomSheetContent, /const insets = useSafeAreaInsets\(\)/);
  assert.match(bottomSheetContent, /const bottomInset = Math\.max\(\s*insets\.bottom,\s*initialWindowMetrics\?\.insets\.bottom \?\? 0,\s*\)/);
  assert.match(bottomSheetContent, /const footerBottomGap = 16/);
  assert.match(bottomSheetContent, /paddingBottom:\s*bottomInset\s*\+\s*footerBottomGap/);
});
