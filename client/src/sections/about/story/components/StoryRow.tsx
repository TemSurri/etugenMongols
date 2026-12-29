import { memo } from "react";
import { motion } from "framer-motion";
import { useAboutReveal } from "../../shared/animations";

type StoryRowProps = {
  body: string;
  image: string;
  reverse?: boolean;
  tone?: "cream" | "green";
  showFullImage?: boolean;
  ornament?: "dark" | "light" | null;
};

export const StoryRow = memo(function StoryRow({
  body,
  image,
  reverse = false,
  tone = "cream",
  showFullImage = false,
  ornament = null,
}: StoryRowProps) {
  const reveal = useAboutReveal();
  const isGreen = tone === "green";

  return (
    <section className={`${isGreen ? "bg-[#27301d]" : "bg-[#fffaf0]"}${ornament ? ` story-ornament-section story-ornament--${ornament}` : ""}`}>
      <motion.article
        {...reveal}
        className={`mx-auto grid max-w-6xl items-center lg:grid-cols-2 ${
          showFullImage ? "" : "lg:min-h-[32rem]"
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

        <div
          className={`relative overflow-hidden ${
            showFullImage ? "w-full" : "h-[22rem] sm:h-[28rem] lg:h-full"
          } ${
            reverse ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <img
            src={image}
            alt=""
            width={showFullImage ? 1280 : 1200}
            height={showFullImage ? 960 : 800}
            loading="lazy"
            decoding="async"
            className={showFullImage ? "block h-auto w-full" : "absolute inset-0 h-full w-full object-cover"}
          />
          <div className="absolute inset-0 bg-[#27301d]/10" />
        </div>
      </motion.article>
    </section>
  );
});

