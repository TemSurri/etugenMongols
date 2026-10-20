import { useEffect, useRef } from "react";

export function useTeamEntrance() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const elements = section.querySelectorAll<HTMLElement>("h2, .team-card");

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).dataset.entrance = "visible";
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.1 });

    // Reveal each heading and card once, including cards below the mobile fold.
    elements.forEach((element) => {
      element.dataset.entrance = "pending";
      observer.observe(element);
    });

    function revealImmediately() {
      elements.forEach((element) => delete element.dataset.entrance);
      observer.disconnect();
    }
    // Keyboard users must never land on an invisible card. A preference change
    // also cancels any pending animation, without replaying it later.
    section.addEventListener("focusin", revealImmediately);
    motion.addEventListener("change", revealImmediately);
    return () => {
      observer.disconnect();
      section.removeEventListener("focusin", revealImmediately);
      motion.removeEventListener("change", revealImmediately);
      elements.forEach((element) => delete element.dataset.entrance);
    };
  }, []);

  return sectionRef;
}
