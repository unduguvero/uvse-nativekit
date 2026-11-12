import assert from "node:assert/strict";
import test from "node:test";
import { scanDeprecatedUsage } from "../verify-deprecated-apis.mjs";

test("disallows deprecated React ElementRef aliases", () => {
  const issues = scanDeprecatedUsage("type X = React.ElementRef<typeof Foo>;\n" +
    "type Y = ElementRef<typeof Bar>;");
  assert.equal(issues.length, 2);
  assert.deepEqual(issues.map((issue) => issue.line), [1, 2]);
  assert.match(issues[0].replacement, /ComponentRef/);
});

test("allows supported React ComponentRef", () => {
  assert.deepEqual(scanDeprecatedUsage(
    "type X = React.ComponentRef<typeof Foo>;\n" +
    "type Y = ComponentRef<typeof Bar>;"),
    []);
});

test("detects old component aliases and allows functional components", () => {
  const issues = scanDeprecatedUsage(
    "type Old = React.VFC<{value: string}>;\n" +
    "type Older = React.StatelessComponent<{value: string}>;");
  assert.equal(issues.length, 2);
  assert.deepEqual(scanDeprecatedUsage("type New = React.FC<{value: string}>;"), []);
});
