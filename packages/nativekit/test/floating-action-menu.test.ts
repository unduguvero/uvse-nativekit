import assert from "node:assert/strict";
import test from "node:test";
import { activateFloatingAction } from "../src/components/buttons/floating-action-menu-model";

test("floating action closes its menu before running the selected action", () => {
  const calls: string[] = [];
  const activated = activateFloatingAction(
    {
      id: "goals",
      label: "Goals",
      onPress: () => calls.push("action"),
    },
    () => calls.push("close"),
  );

  assert.equal(activated, true);
  assert.deepEqual(calls, ["close", "action"]);
});

test("disabled floating actions cannot close the menu or run", () => {
  const calls: string[] = [];
  const activated = activateFloatingAction(
    {
      id: "investments",
      label: "Investments (coming soon)",
      disabled: true,
      onPress: () => calls.push("action"),
    },
    () => calls.push("close"),
  );

  assert.equal(activated, false);
  assert.deepEqual(calls, []);
});
