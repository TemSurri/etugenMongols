import test from "node:test";
import assert from "node:assert/strict";
import { firstInvalidField, revealFormError } from "../src/components/workspace/formFeedback.ts";

function fixture({ top = 600, bottom = 644, scrolled = 100, details = false } = {}) {
  const focusCalls = [];
  const scrollCalls = [];
  const parent = details ? { tagName: "DETAILS", open: false, parentElement: null } : null;
  const scroller = {
    scrollTop: scrolled,
    getBoundingClientRect: () => ({ top: 100, bottom: 500 }),
    scrollTo: options => scrollCalls.push(options),
  };
  const target = {
    parentElement: parent,
    focus: options => focusCalls.push(options),
    closest: selector => { assert.equal(selector, "[data-modal-scroll]"); return scroller; },
    getBoundingClientRect: () => {
      if (parent) assert.equal(parent.open, true, "Collapsed fields must be opened before measuring");
      return { top, bottom };
    },
  };
  return { target, focusCalls, scrollCalls };
}

test("each repeated failure focuses without document scrolling and smoothly reveals the field inside its modal", () => {
  const { target, focusCalls, scrollCalls } = fixture({ details: true });
  revealFormError(target);
  revealFormError(target);
  assert.deepEqual(focusCalls, [{ preventScroll: true }, { preventScroll: true }]);
  assert.deepEqual(scrollCalls, [{ top: 576, behavior: "smooth" }, { top: 576, behavior: "smooth" }]);
});

test("a visible invalid field receives focus without unnecessary scrolling", () => {
  const { target, focusCalls, scrollCalls } = fixture({ top: 150, bottom: 194 });
  revealFormError(target);
  assert.deepEqual(focusCalls, [{ preventScroll: true }]);
  assert.deepEqual(scrollCalls, []);
});

test("errors above the viewport respect reduced motion and clamp to the modal's start", () => {
  const { target, scrollCalls } = fixture({ top: 20, bottom: 64, scrolled: 50 });
  revealFormError(target, true);
  assert.deepEqual(scrollCalls, [{ top: 0, behavior: "instant" }]);
});

test("a persistent footer error gets focus without scrolling content or the page", () => {
  const { target, focusCalls, scrollCalls } = fixture();
  target.closest = () => null;
  target.getBoundingClientRect = () => { throw new Error("Footer needs no scroll measurement"); };
  revealFormError(target);
  assert.deepEqual(focusCalls, [{ preventScroll: true }]);
  assert.deepEqual(scrollCalls, []);
});

test("validation chooses the first invalid enabled field in form order", () => {
  const disabled = { willValidate: false, validity: { valid: false } };
  const valid = { willValidate: true, validity: { valid: true } };
  const first = { willValidate: true, validity: { valid: false } };
  const second = { willValidate: true, validity: { valid: false } };
  assert.equal(firstInvalidField({ elements: [{}, disabled, valid, first, second] }), first);
  assert.equal(firstInvalidField({ elements: [{}, disabled, valid] }), undefined);
});
