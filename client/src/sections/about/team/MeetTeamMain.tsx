import { TeamSection } from "./components/TeamSection";
import {
  teamContent,
  type TeamContent,
  type Lang,
} from "./data/teamContent";

import { motion } from "framer-motion";
import { useAboutReveal } from "../shared/animations";
import { memo } from "react";
import { Link } from "react-router-dom";

type MeetTeamMainProps = {
  lang: Lang;
};

function MeetTeamMain({ lang }: MeetTeamMainProps) {
  const copy = teamContent[lang];

  return (
    <main className="team-page-main bg-[#faf8f3] text-[#27301d]">
      <TeamSection lang={lang} />

      <ImpactSection copy={copy} lang={lang} />
    </main>
  );
}

function ImpactSection({ copy, lang }: { copy: TeamContent; lang: Lang }) {
  const reveal = useAboutReveal();
  return (
    <motion.div {...reveal} lang={lang} className="px-6 pb-16 text-center">
      <p className="mb-5 text-lg leading-relaxed sm:text-xl">{copy.impactIntro}</p>
      <Link
        to="/about/impact"
        className="inline-flex bg-[#27301d] px-8 py-4 text-xs font-bold uppercase tracking-[0.22em] text-[#fffaf0] no-underline transition-colors duration-200 hover:bg-[#435035] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#27301d]"
      >
        {copy.impactButton}
      </Link>
    </motion.div>
  );
}

export default memo(MeetTeamMain);
