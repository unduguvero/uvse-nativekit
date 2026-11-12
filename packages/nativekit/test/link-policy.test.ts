import assert from "node:assert/strict";
import test from "node:test";
import { isAllowedExternalUrl } from "../src/utils/link-policy";
test("only safe HTTPS URL schemes are accepted", () => {
  assert.equal(isAllowedExternalUrl("https://example.com/privacy"), true);
  assert.equal(isAllowedExternalUrl("https://user:password@example.com"), false);
  assert.equal(isAllowedExternalUrl("http://example.com"), false);
  assert.equal(isAllowedExternalUrl("javascript:alert(1)"), false);
  assert.equal(isAllowedExternalUrl("file:///data/private.txt"), false);
});
