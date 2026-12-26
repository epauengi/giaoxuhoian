import assert from "node:assert/strict";
import { getNextMass } from "../src/lib/data/gio-le";

// Sunday begins at 17:00 UTC on Saturday in Hội An, regardless of process TZ.
const beforeMidnight = getNextMass(new Date("2026-11-21T16:59:00Z"));
assert.equal(beforeMidnight.time, "05:30");
assert.equal(beforeMidnight.isTomorrow, true);
assert.equal(beforeMidnight.diffMinutes, 331);

const afterMidnight = getNextMass(new Date("2026-11-21T17:00:00Z"));
assert.equal(afterMidnight.time, "05:30");
assert.equal(afterMidnight.isToday, true);
assert.equal(afterMidnight.diffMinutes, 330);

const afterLastMass = getNextMass(new Date("2026-11-22T12:00:00Z"));
assert.equal(afterLastMass.time, "05:00");
assert.equal(afterLastMass.isTomorrow, true);

console.log("Hội An Mass time checks passed.");
