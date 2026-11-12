import assert from "node:assert/strict";
import test from "node:test";
import {
  flattenVisibleTree, normalizeTreeSelection, toggleTreeSelection,
  treeCheckState, validateTree, type TreeNode,
} from "../src/model";

const tree: TreeNode[] = [
  { id: "all", label: "All branches", children: [
    { id: "a", label: "North", children: [
      { id: "a1", label: "Hazina" }, { id: "a2", label: "Annex" },
    ] },
    { id: "b", label: "South", children: [{ id: "b1", label: "Kasarani" }] },
  ] },
  { id: "disabled", label: "Unavailable", disabled: true },
];
test("hierarchical selection handles parent and partial checks without mutation", () => {
  const first = toggleTreeSelection(tree, [], "a");
  assert.equal(first.error, null);
  assert.ok(first.selectedIds.includes("a1") && first.selectedIds.includes("a2"));
  assert.ok(first.selectedIds.includes("a"));
  assert.equal(treeCheckState(tree[0]!, first.selectedIds), "mixed");
  const second = toggleTreeSelection(tree, first.selectedIds, "b");
  assert.equal(treeCheckState(tree[0]!, second.selectedIds), "checked");
  const third = toggleTreeSelection(tree, second.selectedIds, "a1");
  assert.equal(treeCheckState(tree[0]!, third.selectedIds), "mixed");
  assert.deepEqual(tree[0]?.children?.map((n) => n.id), ["a", "b"]);
});
test("selection guard refuses more leaves than allowed", () => {
  const result = toggleTreeSelection(tree, [], "all", 2);
  assert.equal(result.error, "limit_exceeded");
  assert.deepEqual(result.selectedIds, []);
});
test("filtered result includes ancestors; collapsed view omits children", () => {
  assert.deepEqual(flattenVisibleTree(tree, []).map((r) => r.node.id), ["all", "disabled"]);
  assert.deepEqual(flattenVisibleTree(tree, [], "Kasarani").map((r) => r.node.id),
    ["all", "b", "b1"]);
});
test("invalid repeated IDs and object cycles are detected", () => {
  assert.ok(validateTree([{ id: "same", label: "One" }, { id: "same", label: "Two" }]).length);
  const cyclic: TreeNode = { id: "loop", label: "Loop" };
  (cyclic as { children: TreeNode[] }).children = [cyclic];
  assert.ok(validateTree([cyclic]).some((e) => e.includes("Circular")));
});
test("normalization filters disabled IDs", () => {
  assert.deepEqual(normalizeTreeSelection(tree, ["disabled", "a1"]), ["a1"]);
});
