import assert from "node:assert/strict";
import test from "node:test";
import {widgetColumnCount} from "../src/utils/widget-layout";
test("widget grid reduces to phone, tablet and wide sizes",()=>{
  assert.equal(widgetColumnCount(330),1);
  assert.equal(widgetColumnCount(640),2);
  assert.equal(widgetColumnCount(1200),3);
  assert.equal(widgetColumnCount(-1),1);
  assert.equal(widgetColumnCount(0),1);
});