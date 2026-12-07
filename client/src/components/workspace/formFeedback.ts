/** Focus without moving the document; scroll only the owning modal's content. */
export function revealFormError(target: HTMLElement, reducedMotion = false) {
  let parent: HTMLElement | null = target.parentElement;
  while (parent) {
    if (parent.tagName === "DETAILS") (parent as HTMLDetailsElement).open = true;
    parent = parent.parentElement;
  }
  target.focus({ preventScroll: true });
  const scroller = target.closest<HTMLElement>("[data-modal-scroll]");
  if (!scroller) return;
  const field = target.getBoundingClientRect();
  const viewport = scroller.getBoundingClientRect();
  if (field.top < viewport.top + 16 || field.bottom > viewport.bottom - 16) {
    scroller.scrollTo({ top: Math.max(0, scroller.scrollTop + field.top - viewport.top - 24), behavior: reducedMotion ? "instant" : "smooth" });
  }
}

export function firstInvalidField(form: HTMLFormElement) {
  return Array.from(form.elements).find((element): element is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
    "willValidate" in element && Boolean(element.willValidate) && "validity" in element && !(element.validity as ValidityState).valid,
  );
}
