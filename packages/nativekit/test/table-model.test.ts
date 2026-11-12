import test from "node:test";
import assert from "node:assert/strict";
import { filterTableRows, paginateRows, sortTableRows } from "../src/utils/table-model";

const data = [{ id: "a", qty: 9, name: "Item 10" }, { id: "b", qty: 2, name: "Item 2" },
  { id: "c", qty: 2, name: "item 3" }];

test("stable numeric and natural sorting without mutating source", () => {
  assert.deepEqual(sortTableRows(data, { key: "name", direction: "asc" }).map((r) => r.id), ["b", "c", "a"]);
  assert.deepEqual(sortTableRows(data, { key: "qty", direction: "asc" }).map((r) => r.id), ["b", "c", "a"]);
  assert.equal(data[0]?.id, "a");
});
test("pagination clamps out of range page and size", () => {
  assert.equal(paginateRows(data, 99, 2).page, 2);
  assert.equal(paginateRows(data, 99, 2).rows.length, 1);
  assert.equal(paginateRows(data, -1, 2).page, 1);
});
test("search supports text projection", () => {
  assert.deepEqual(filterTableRows(data, "ITEM 2", (r) => r.name).map((r) => r.id), ["b"]);
});
