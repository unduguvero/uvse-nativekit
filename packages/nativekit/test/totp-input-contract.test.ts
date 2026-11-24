import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const inputSource = readFileSync(
  new URL("../src/components/inputs/inputs.tsx", import.meta.url),
  "utf8",
);

test("NativeKit exports a six-digit TOTP input with one-time-code autofill", () => {
  assert.match(inputSource, /export function TOTPInput\(/);
  assert.match(inputSource, /autoComplete="one-time-code"/);
  assert.match(inputSource, /textContentType="oneTimeCode"/);
  assert.match(inputSource, /text\.replace\(\/\\D\/g, ""\)/);
});

test("legacy OTPInput remains a source-compatible alias", () => {
  assert.match(inputSource, /export const OTPInput = TOTPInput/);
});
