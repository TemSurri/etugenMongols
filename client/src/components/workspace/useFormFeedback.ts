import { useCallback, useEffect, useRef, useState } from "react";
import { firstInvalidField, revealFormError } from "./formFeedback";

export function useFormFeedback() {
  const formRef = useRef<HTMLFormElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const [failure, setFailure] = useState<{ message: string; target?: string | HTMLElement } | null>(null);
  // A new object on EVERY failure, even when the error text hasn't changed.
  const fail = useCallback((message: string, target?: string | HTMLElement) => setFailure({ message, target }), []);
  const clear = useCallback(() => setFailure(null), []);
  useEffect(() => {
    if (!failure) return;
    const field = typeof failure.target === "string" ? formRef.current?.querySelector<HTMLElement>(failure.target) : failure.target;
    const target = field ?? errorRef.current;
    if (!target) return;
    const previousDescription = field?.getAttribute("aria-describedby");
    if (field) {
      field.setAttribute("aria-invalid", "true");
      if (errorRef.current?.id) field.setAttribute("aria-describedby", [previousDescription, errorRef.current.id].filter(Boolean).join(" "));
    } else if (errorRef.current) errorRef.current.scrollTop = 0;
    const frame = requestAnimationFrame(() => revealFormError(target, window.matchMedia("(prefers-reduced-motion: reduce)").matches));
    return () => {
      cancelAnimationFrame(frame);
      field?.removeAttribute("aria-invalid");
      if (previousDescription) field?.setAttribute("aria-describedby", previousDescription);
      else field?.removeAttribute("aria-describedby");
    };
  }, [failure]);
  const validate = useCallback(() => {
    const field = formRef.current && firstInvalidField(formRef.current);
    if (!field) return true;
    fail(field.validationMessage, field);
    return false;
  }, [fail]);
  return { formRef, errorRef, error: failure?.message ?? null, fail, clear, validate };
}
