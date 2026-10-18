import { StoryRow } from "./components/StoryRow";
import { rowMotion } from "./animations";
import { STORY_ROW_CONFIG } from "./data/storyLayout";
import { storyContent, type Lang } from "./data/storyContent";

import { motion } from "framer-motion";
import { memo } from "react";
import { Link } from "react-router-dom";
import { mediaReveal } from "../shared/animations";
import { aboutMedia } from "../shared/media/aboutMedia";
import "./styles/storyOrnaments.css";

type OurStoryMainProps = {
  lang: Lang;
};

function OurStoryMain({ lang }: OurStoryMainProps) {
  const copy = storyContent[lang];
  const mainStoryRows = copy.story.slice(0, 4);
  const finalStoryRow = copy.story[4];

  return (
    <main
      id="story"
      className="scroll-mt-20 overflow-hidden bg-[#fffaf0] text-[#27301d]"
    >
      <section className="story-ornament-section story-ornament--hero bg-white px-6 pb-12 pt-32 text-center md:px-10 md:pt-36">
        <motion.div
          variants={rowMotion}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-4xl"
        >
          <h1 className="text-4xl font-semibold leading-tight text-[#27301d] md:text-6xl">
            {copy.storyTitle}
          </h1>
        </motion.div>
      </section>

      {mainStoryRows.map((item, index) => {
        const config = STORY_ROW_CONFIG[index];

        return (
          <StoryRow
            key={item.imageKey}
            body={item.body}
            image={aboutMedia.story[item.imageKey]}
            reverse={config.reverse}
            tone={config.tone}
            imageLarge={config.imageLarge}
            ornament={config.ornament}
          />
        );
      })}

      <section className="bg-[#efefec]">
        <motion.article
          variants={rowMotion}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.24 }}
          className="mx-auto grid max-w-6xl items-center lg:min-h-[34rem] lg:grid-cols-2"
        >
          <div className="flex h-full items-center px-6 py-14 text-center md:px-10 lg:px-12 lg:py-18">
            <p className="mx-auto max-w-lg text-[15px] leading-8 text-[#4e593c] sm:text-base sm:leading-8">
              {finalStoryRow.body}
            </p>
          </div>

          <motion.div
            variants={mediaReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative h-[22rem] overflow-hidden sm:h-[28rem] lg:h-full"
          >
            <img
              src={aboutMedia.story[finalStoryRow.imageKey]}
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

      <section className="story-ornament-section story-ornament--closing bg-[#fffaf0] px-6 py-20 text-center md:px-10">
        <motion.div
          variants={rowMotion}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          className="mx-auto max-w-4xl"
        >
          <h2 className="text-3xl font-semibold leading-tight text-[#27301d] md:text-5xl">
            {copy.purposeTitle}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-[#59604d] md:text-2xl">
            {copy.closing}
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/about/team"
              className="inline-flex bg-[#27301d] px-8 py-4 text-xs font-bold uppercase tracking-[0.22em] text-[#fffaf0] no-underline transition-colors duration-200 hover:bg-[#b39135]"
            >
              {copy.meetTeam}
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}

export default memo(OurStoryMain);
