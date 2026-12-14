import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import { gzipSync, gunzipSync } from "node:zlib";
import { initial, defaults, shift, topics } from "../src/course.ts";
const storage = new Map();
const props = {
  getProperties: () => Object.fromEntries(storage),
  setProperties: (obj) => {
    for (const [k, v] of Object.entries(obj)) {
      assert(v.length < 8000);
      storage.set(k, v);
    }
  },
  getProperty: (k) => storage.get(k),
  setProperty: (k, v) => storage.set(k, v),
  deleteProperty: (k) => storage.delete(k),
};
const script = vm.createContext({
  PropertiesService: { getUserProperties: () => props },
  LockService: { getUserLock: () => ({ waitLock() {}, releaseLock() {} }) },
  Utilities: {
    base64Encode: (b) => b.toString("base64"),
    base64Decode: (s) => Buffer.from(s, "base64"),
    newBlob: (v) => Buffer.from(v),
    gzip: (b) => ({ getBytes: () => gzipSync(b) }),
    ungzip: (b) => ({ getDataAsString: () => gunzipSync(b).toString() }),
  },
});
vm.runInContext(fs.readFileSync("dist/RailPrep.gs", "utf8"), script);
assert(script.dashboardHtml_().startsWith("<!doctype html>"));
assert.equal(script.readStudy().version, 0);
let data = initial();
for (let n = 0; n < 365; n++) {
  let day = shift("2026-12-14", n);
  data.stages[1].plans[day] = defaults(day, 1);
  data.stages[2].scores.push({
    day,
    total: 120,
    correct: n % 103,
    wrong: 10,
    sub: 3,
    id: "score-" + n,
    title: "Mock " + n,
  });
}
for (const t of topics)
  data.stages[1].done[t.id] = { day: "2026-12-14", reviews: [], next: "2026-12-15" };
assert.equal(script.saveStudy({ version: 0, data }).version, 1);
assert.equal(script.saveStudy({ version: 0, data }).conflict, true);
assert.equal(JSON.stringify(script.readStudy().data), JSON.stringify(data));
assert.equal(script.saveStudy({ version: 1, data }).version, 2);
assert.equal(JSON.stringify(script.readStudy().data), JSON.stringify(data));
console.log(
  "Apps Script adapter tests passed with simulated services.",
  storage.size,
  "storage entries",
);
