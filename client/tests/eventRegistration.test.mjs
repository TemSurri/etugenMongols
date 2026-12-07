import test from "node:test";
import assert from "node:assert/strict";
import { canRegisterForEvent } from "../src/sections/events/model/eventRegistration.ts";

const event = { type: "EVENT", registerable: true, availableSpots: null, dates: ["2026-12-03"] };
test("registration follows the enabled setting for both events and programs", () => {
  assert.equal(canRegisterForEvent(event), true);
  assert.equal(canRegisterForEvent({ ...event, type: "PROGRAM", registerable: false }), false);
  assert.equal(canRegisterForEvent({ ...event, registerable: false }), false);
  assert.equal(canRegisterForEvent({ ...event, type: "PROGRAM" }), true);
});
test("dates and capacity do not override explicitly enabled e-transfer registration", () => {
  for (const change of [{ availableSpots: 0 }, { dates: ["2000-01-01"] }, { dates: [] }]) {
    assert.equal(canRegisterForEvent({ ...event, ...change }), true);
  }
});
