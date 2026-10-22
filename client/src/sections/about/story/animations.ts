import { cubicBezier, type Variants } from "framer-motion";

const easeOut = cubicBezier(0.22, 1, 0.36, 1);

export const rowMotion: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
};

