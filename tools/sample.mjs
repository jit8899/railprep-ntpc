// Build a small fictional backup for screenshots. Loading it is always opt-in.
import { writeFileSync, mkdirSync } from "node:fs";
import { initial, chapters, today, shift, defaults } from "../src/course.ts";
const data = initial(),
  stage = data.stages[1],
  now = today();
let n = 0;
for (const c of chapters) {
  for (const t of c.topics) {
    const ordinal = n++;
    const complete = (ordinal * 37 + 7) % 101 < [64, 54, 39][t.s];
    if (!complete) continue;
    const day = shift(now, -((ordinal * 7) % 29));
    const reviews = day < shift(now, -3) ? [shift(day, 1)] : [];
    stage.done[t.id] = { day, reviews, next: shift(now, (ordinal % 12) - 1) };
  }
}
stage.plans[now] = defaults(now, 1).map((s, i) => ({
  ...s,
  title: [
    "लाभ और हानि",
    "कोडिंग-डिकोडिंग",
    "भारतीय संविधान",
    "आज के कठिन सवाल",
  ][i],
  done: i < 2,
}));
stage.scores = [
  [58, 21],
  [62, 15],
  [67, 18],
  [66, 12],
  [71, 15],
  [78, 12],
  [76, 9],
  [82, 9],
]
  .map(([correct, wrong], i) => ({
    id: "example-" + i,
    day: shift(now, -(7 - i) * 2),
    sub: 3,
    title: "CBT-1 Mock Test " + String(i + 1).padStart(2, "0"),
    total: 100,
    correct,
    wrong,
  }))
  .reverse();
mkdirSync("dist", { recursive: true });
writeFileSync("dist/sample.json", JSON.stringify({ railprep: 1, data }));
