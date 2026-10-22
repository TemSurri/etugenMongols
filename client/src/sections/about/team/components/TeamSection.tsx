import { teamContent } from "../data/teamContent";
import { FOUNDERS, EXECUTIVE_TEAM } from "../data/teamMembers";
import type { Lang } from "../types/teamTypes";
import { TeamGrid } from "./TeamGrid";
import "../styles/team.css";
import "../styles/teamBackground.css";

export function TeamSection({ lang }: { lang: Lang }) {
  const copy = teamContent[lang];
  return (
    <div className="team-background">
      <div className="team-section">
        <h1 className="sr-only">{copy.title}</h1>
        <TeamGrid title={copy.foundersTitle} members={FOUNDERS} lang={lang} layout="board" />
        <TeamGrid title={copy.executiveTitle} members={EXECUTIVE_TEAM} lang={lang} layout="creative" />
      </div>
    </div>
  );
}
