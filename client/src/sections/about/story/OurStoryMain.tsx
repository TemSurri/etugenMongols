import { StoryRow } from "./components/StoryRow";
import { STORY_ROW_CONFIG } from "./data/storyLayout";
import { storyContent, type Lang } from "./data/storyContent";

import { motion } from "framer-motion";
import { memo } from "react";
import { Link } from "react-router-dom";
import { useAboutReveal } from "../shared/animations";
import { aboutMedia } from "../shared/media/aboutMedia";
import "./styles/storyOrnaments.css";

type OurStoryMainProps = {
  lang: Lang;
};

function OurStoryMain({ lang }: OurStoryMainProps) {
  const reveal = useAboutReveal();
  const copy = storyContent[lang];

  return (
    <main
      id="story"
      className="scroll-mt-20 overflow-hidden bg-[#fffaf0] text-[#27301d]"
    >
      <section className="story-ornament-section story-ornament--hero bg-white px-6 pb-12 pt-32 text-center md:px-10 md:pt-36">
        <motion.div
          {...reveal}
          className="mx-auto max-w-4xl"
        >
          <h1 className="text-4xl font-normal leading-tight text-[#27301d] md:text-6xl">
            {copy.storyTitle}
          </h1>
        </motion.div>
      </section>

      {copy.story.map((item, index) => {
        const config = STORY_ROW_CONFIG[index];

        return (
          <StoryRow
            key={item.imageKey}
            body={item.body}
            image={aboutMedia.story[item.imageKey]}
            reverse={config.reverse}
            tone={config.tone}
            showFullImage={item.imageKey === "founding"}
            ornament={config.ornament}
          />
        );
      })}

      <section className="story-ornament-section story-ornament--closing bg-[#27301d] px-6 py-20 text-center md:px-10">
        <motion.div
          {...reveal}
          className="mx-auto max-w-4xl"
        >
          <p className="mx-auto max-w-3xl text-[15px] leading-8 text-[#f3ead2] sm:text-base">
            {copy.closing}
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/about/team"
              className="inline-flex bg-[#fffaf0] px-8 py-4 text-xs font-bold uppercase tracking-[0.22em] text-[#27301d] no-underline transition-colors duration-200 hover:bg-[#e0c779] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fffaf0]"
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
