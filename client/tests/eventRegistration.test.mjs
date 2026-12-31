import test from "node:test";
import assert from "node:assert/strict";
import { canRegisterForEvent, remainingSpotsLabel } from "../src/sections/events/model/eventRegistration.ts";

test("public availability counts appear only for the last ten spots", () => {
  for (const spots of [null, 0, 11, 100]) {
    assert.equal(remainingSpotsLabel(spots, "en"), null);
    assert.equal(remainingSpotsLabel(spots, "mn"), null);
  }
  assert.equal(remainingSpotsLabel(1, "en"), "1 spot remaining");
  assert.equal(remainingSpotsLabel(10, "en"), "10 spots remaining");
  assert.equal(remainingSpotsLabel(10, "mn"), "Сул орон тоо: 10");
});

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
