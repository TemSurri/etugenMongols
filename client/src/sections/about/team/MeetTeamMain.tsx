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
    <main className="team-page-main bg-white text-[#27301d]">
      <TeamSection lang={lang} />

      <ImpactSection copy={copy} lang={lang} />
    </main>
  );
}

function ImpactSection({ copy, lang }: { copy: TeamContent; lang: Lang }) {
  const reveal = useAboutReveal();
  return (
    <section className="team-mission" aria-label={copy.impactButton} lang={lang}>
      <motion.div
        className="team-impact-container relative z-10"
        {...reveal}
      >
        <p className="mb-8 text-xl leading-relaxed text-[#e0e4d8] md:text-2xl">{copy.impactIntro}</p>
        <Link
          to="/about/impact"
          className={[
            "inline-flex min-h-14 items-center justify-center",
            "border border-white bg-white px-10 py-5",
            "text-xs font-bold uppercase tracking-[0.22em] text-[#27301d]",
            "no-underline",
            "transition-colors duration-300",
            "hover:bg-transparent hover:text-white",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-white focus-visible:ring-offset-4",
            "focus-visible:ring-offset-[#27301d]",
          ].join(" ")}
        >
          {copy.impactButton}
        </Link>
      </motion.div>
    </section>
  );
}

export default memo(MeetTeamMain);
