import test from "node:test";
import assert from "node:assert/strict";
import { api } from "../src/api/client.ts";
import {
  applyToVolunteer, listVolunteers, getVolunteer, updateVolunteerStatus, deleteVolunteer,
} from "../src/sections/involvement/volunteerApi.ts";

test("volunteer requests use the application DTO, paired cursors and profile status endpoint", async t => {
  const original = api.defaults.adapter;
  t.after(() => { api.defaults.adapter = original; });
  const calls = [];
  const cursor = { cursorId: "id", cursorCreatedAt: "2026-01-01T01:00:00.123456Z" };
  const page = { volunteers: [], ...cursor };
  api.defaults.adapter = async config => {
    calls.push([config.method, config.url, config.params ?? (config.data && JSON.parse(config.data))]);
    return { data: page, status: 200, headers: {}, config };
  };
  const form = { firstName: "A", lastName: "B", phoneNumber: "123", email: "a@example.org", desc: "Music" };
  await applyToVolunteer(form);
  assert.deepEqual(await listVolunteers("ALL"), page);
  await listVolunteers("SUBMITTED", page);
  await listVolunteers("APPROVED", { ...cursor, cursorId: null });
  await getVolunteer("id");
  await updateVolunteerStatus("id", "APPROVED");
  await updateVolunteerStatus("id", "SUBMITTED");
  await deleteVolunteer("id");
  assert.deepEqual(calls, [
    ["post", "/volunteer", form],
    ["get", "/volunteer", {}],
    ["get", "/volunteer", { status: "SUBMITTED", ...cursor }],
    ["get", "/volunteer", { status: "APPROVED" }],
    ["get", "/volunteer/id", undefined],
    ["patch", "/volunteer/id/status", { status: "APPROVED" }],
    ["patch", "/volunteer/id/status", { status: "SUBMITTED" }],
    ["delete", "/volunteer/id", undefined],
  ]);
});
