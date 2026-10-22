import { useReducedMotion } from "framer-motion";

/** Match Impact's default ease-out, 16px lift and one-time viewport reveal. */
export function useAboutReveal() {
  const reducedMotion = useReducedMotion();
  return {
    initial: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: { duration: reducedMotion ? 0 : 0.6 },
  };
}
