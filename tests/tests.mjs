import assert from "node:assert/strict";
import {
  topics,
  chapters,
  defaults,
  priority,
  net,
  pct,
  shift,
  review,
  initial,
} from "../src/course.ts";
assert.equal(chapters.length, 44);
assert.equal(topics.length, 179);
assert.equal(new Set(topics.map((t) => t.id)).size, 179);
for (const stage of [1, 2]) {
  for (const s of [0, 1, 2]) {
    assert(chapters.some((c) => c.s === s && priority(c, stage)));
  }
  for (let d = 0; d < 366; d++) {
    const sessions = defaults(shift("2026-12-14", d), stage);
    assert(
      sessions.every(
        (s, i) =>
          s.title && s.start < s.end && (!i || s.start >= sessions[i - 1].end),
      ),
    );
  }
}
assert.equal(shift("2026-12-31", 1), "2027-01-01");
assert.equal(shift("2028-02-28", 1), "2028-02-29");
assert.equal(net({ correct: 78, wrong: 12 }), 74);
assert.equal(net({ correct: 0, wrong: 1 }), -0.33);
assert.equal(net({ correct: 55, wrong: 8 }), 52.33);
assert.equal(pct(0, 0), 0);
assert.equal(pct(0, 179), 0);
assert.equal(pct(1, 179), 1);
assert.equal(pct(178, 179), 99);
assert.equal(pct(179, 179), 100);
const st = initial();
const m = { day: "2026-12-14", next: "2026-12-15", reviews: [] };
st.stages[1].done["profit-0"] = m;
assert.equal(Object.keys(st.stages[2].done).length, 0);
const result = review(m, m.next);
assert.equal(result.next, "2026-12-18");
assert.equal(review(result, result.next).next, "2026-12-25");
assert.deepEqual(review(result, result.next, true), m);
console.log(
  "Passed: both stage inventories, 732 daily plans, review dates, score and progress calculations, and independent records.",
);
assert.equal(Object.keys(initial().stages[1].done).length, 0);
assert.equal(initial().stages[1].scores.length, 0);
assert.equal(priority({ pair: [89, 45] }, 1), false);
assert.equal(priority({ pair: [90, 45] }, 1), true);
assert.equal(priority({ pair: [140, 44] }, 1), false);
assert.equal(priority({ single: 2 }, 2), false);
assert.equal(priority({ single: 3 }, 2), true);
