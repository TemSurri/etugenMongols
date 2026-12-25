import InitiativeImage from "../../../components/media/InitiativeImage";
import { memo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Lang, UpcomingEventItem } from "../types";
import { directoryCopy } from "../content/directoryCopy";
import { useEventEntrance } from "../hooks/useEventEntrance";

import { ArrowRight, Clock3, MapPin } from "lucide-react";
import { nextEventDate } from "../model/eventDirectory";
import { EVENTS_COPY } from "../content/eventsCopy";

type Props = {
  event: UpcomingEventItem;
  lang: Lang;
  index: number;
  past?: boolean;
  today: string;
  selectedDate: string | null;
};

function UpcomingEventCard({ event, lang, index, past = false, today, selectedDate }: Props) {
  const copy = directoryCopy[lang];
  const entrance = useEventEntrance();
  const featured = index < 2 && !past;
  const date = selectedDate ?? (past ? [...event.dates].sort().at(-1) : nextEventDate(event.dates, today));
  const dateLabel = date && new Date(date + "T12:00:00Z").toLocaleDateString(lang === "mn" ? "mn-MN" : "en-CA", {
    weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
  });
  return (
    <motion.div {...entrance}>
      <Link to={event.href} className={featured ? "event-entry event-feature" : "event-entry"}>
        <div className="event-cover">
          {event.imageSrc && <InitiativeImage lang={lang} src={event.imageSrc} alt={event.imageAlt} width={480} height={360}
            loading={featured ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover" />}
        </div>
        <div className="event-summary">
          {featured && event.imageSrc && (
            <span aria-hidden="true" className="directory-cover-tint" style={{ backgroundImage: `url("${event.imageSrc}")` }} />
          )}
          <div className="event-when">
            {date ? <time dateTime={date}>{dateLabel}</time> : copy.schedulePending}
            {event.dates.length > 1 && <span title={event.date}>{event.dates.length} {lang === "mn" ? "өдөр" : "dates"}</span>}
          </div>
          <h3>{event.title}</h3>
          {event.time && <p><Clock3 aria-hidden="true" size={15} />{event.time}</p>}
          {event.location && <p><MapPin aria-hidden="true" size={15} />{event.location}</p>}
          {!past && !event.registerable && <p>{copy.closed}</p>}
          {featured && <span className="event-open">{EVENTS_COPY[lang].viewEvent} <ArrowRight aria-hidden="true" size={17} /></span>}
        </div>
        {!featured && <ArrowRight aria-hidden="true" size={18} />}
      </Link>
    </motion.div>
  );
}
export default memo(UpcomingEventCard);
