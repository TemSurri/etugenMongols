import InitiativeImage from "../../../components/media/InitiativeImage";
import { memo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Lang, UpcomingEventItem } from "../types";
import { directoryCopy } from "../content/directoryCopy";
import { useEventEntrance } from "../hooks/useEventEntrance";

type Props = { event: UpcomingEventItem; lang: Lang; index: number; past?: boolean };

function UpcomingEventCard({ event, lang, index, past = false }: Props) {
  const copy = directoryCopy[lang];
  const entrance = useEventEntrance();
  return (
    <motion.div {...entrance}>
      <Link to={event.href} className={"group flex min-w-0 items-center gap-3 border p-3 text-[#303824] transition-colors duration-500 motion-reduce:duration-0 hover:border-[#9a7b26]/45 hover:bg-[#fffdf7] sm:gap-5 sm:p-4 " + (past ? "border-[#303824]/10 bg-[#f5f0e6]/50" : "border-[#b8953b] bg-[#fffdf5] shadow-[inset_3px_0_0_#b8953b]")}>
        <div className="h-22 w-22 shrink-0 overflow-hidden bg-[#e7e1d3] sm:h-26 sm:w-34">
          <InitiativeImage lang={lang} src={event.imageSrc} alt={event.imageAlt} width={272} height={208}
            loading={index === 0 && !past ? "eager" : "lazy"} decoding="async"
            className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className={"line-clamp-2 text-xs font-medium leading-5 " + (past ? "text-[#667056]" : "text-[#8a6c22]")}>{event.date || copy.schedulePending}</p>
          {event.time && <p className="text-xs leading-5 text-[#667056]">{event.time}</p>}
          <h3 className="mt-1 line-clamp-2 break-words text-base font-semibold leading-snug sm:text-lg">{event.title}</h3>
          {event.location && <p className="mt-1 line-clamp-1 text-xs leading-5 text-[#667056] sm:text-sm">{event.location}</p>}
          {!past && !event.registerable && <p className="mt-1 text-xs text-[#667056]">{copy.closed}</p>}
        </div>
      </Link>
    </motion.div>
  );
}
export default memo(UpcomingEventCard);
