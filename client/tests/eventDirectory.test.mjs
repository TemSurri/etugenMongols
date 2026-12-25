import test from "node:test";
import assert from "node:assert/strict";
import { calendarDays, groupEvents, localDateKey, nextEventDate, shiftMonth } from "../src/sections/events/model/eventDirectory.ts";

test("the featured date includes today and skips earlier occurrences", () => {
  const dates = ["2026-12-18", "2026-12-02", "2026-12-10"];
  assert.equal(nextEventDate(dates, "2026-12-02"), "2026-12-02");
  assert.equal(nextEventDate(dates, "2026-12-03"), "2026-12-10");
  assert.equal(nextEventDate(dates, "2026-12-19"), undefined);
  assert.equal(nextEventDate([], "2026-12-02"), undefined);
});

test("event directory sorts upcoming sessions and past events without prematurely ending multi-date events", () => {
  const events = [
    { id: "later", dates: ["2026-12-10"] },
    { id: "old", dates: ["2025-07-01"] },
    { id: "ongoing", dates: ["2026-11-29", "2026-11-01"] },
    { id: "today", dates: ["2026-11-25"] },
    { id: "recent", dates: ["2026-11-24", "2026-11-20"] },
    { id: "undated", dates: [] },
  ];
  const original = structuredClone(events);
  const result = groupEvents(events, "2026-11-25");
  assert.deepEqual(result.upcoming.map(event => event.id), ["today", "ongoing", "later", "undated"]);
  assert.deepEqual(result.past.map(event => event.id), ["recent", "old"]);
  assert.deepEqual(events, original);
  assert.equal(groupEvents(events, "2026-11-30").past[0].id, "ongoing");
});

test("calendar uses a stable Monday-first six-week layout, including leap days and adjacent years", () => {
  const leapMonth = calendarDays("2024-02");
  assert.equal(leapMonth.length, 42);
  assert.equal(new Set(leapMonth).size, 42);
  assert.equal(leapMonth[0], "2024-01-29");
  assert.ok(leapMonth.includes("2024-02-29"));
  assert.equal(calendarDays("2026-03")[0], "2026-02-23");
  assert.equal(shiftMonth("2026-12", 1), "2027-01");
  assert.equal(shiftMonth("2026-01", -1), "2025-12");
});

test("today is derived from the visitor's calendar date, including either side of midnight", () => {
  assert.equal(localDateKey(new Date(2026, 10, 25, 0, 1)), "2026-11-25");
  assert.equal(localDateKey(new Date(2026, 10, 25, 23, 59)), "2026-11-25");
});
