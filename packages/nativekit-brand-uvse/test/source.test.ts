import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
test("user-supplied logo stays a vector with two paths and two circles",()=>{
 const xml=readFileSync(new URL("../assets/uvse.svg",import.meta.url),"utf8");
 assert.equal((xml.match(/<path /g)??[]).length,2);
 assert.equal((xml.match(/<circle /g)??[]).length,2);
 assert.match(xml,/viewBox="0 0 2160 2160"/);
});
