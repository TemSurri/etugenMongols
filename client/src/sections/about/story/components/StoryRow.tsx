import { memo } from "react";
import { motion } from "framer-motion";
import { mediaReveal } from "../../shared/animations";
import { rowMotion } from "../animations";

type StoryRowProps = {
  body: string;
  image: string;
  reverse?: boolean;
  tone?: "cream" | "green";
  imageLarge?: boolean;
  ornament?: "dark" | "light" | null;
};

export const StoryRow = memo(function StoryRow({
  body,
  image,
  reverse = false,
  tone = "cream",
  imageLarge = false,
  ornament = null,
}: StoryRowProps) {
  const isGreen = tone === "green";

  return (
    <section className={`${isGreen ? "bg-[#27301d]" : "bg-[#fffaf0]"}${ornament ? ` story-ornament-section story-ornament--${ornament}` : ""}`}>
      <motion.article
        variants={rowMotion}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.24 }}
        className={`mx-auto grid max-w-6xl items-center lg:grid-cols-2 ${
          imageLarge ? "lg:min-h-[39rem]" : "lg:min-h-[32rem]"
        }`}
      >
        <div
          className={`flex h-full items-center px-6 py-14 md:px-10 lg:px-12 lg:py-16 ${
            reverse ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <p
            className={`max-w-lg text-[15px] leading-8 sm:text-base sm:leading-8 ${
              isGreen ? "text-[#f3ead2]" : "text-[#4e593c]"
            }`}
          >
            {body}
          </p>
        </div>

        <motion.div
          variants={mediaReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className={`relative h-[22rem] overflow-hidden sm:h-[28rem] lg:h-full ${
            reverse ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <img
            src={image}
            alt=""
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#27301d]/10" />
        </motion.div>
      </motion.article>
    </section>
  );
});

