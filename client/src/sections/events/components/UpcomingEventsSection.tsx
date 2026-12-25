import { memo } from "react";
import type { Lang, UpcomingEventItem } from "../types";
import { directoryCopy } from "../content/directoryCopy";
import UpcomingEventCard from "./UpcomingEventCard";

type Props = { events: UpcomingEventItem[]; lang: Lang; past?: boolean; selectedDate: string | null; today: string };
const PAST_LIMIT = 3;

function UpcomingEventsSection({ events, lang, past = false, selectedDate, today }: Props) {
  const copy = directoryCopy[lang];
  const matches = selectedDate ? events.filter(event => event.dates.includes(selectedDate)) : events;
  const shown = past ? matches.slice(0, PAST_LIMIT) : matches;
  const id = past ? "past-events-title" : "upcoming-events-title";
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="directory-heading">{past ? copy.past : copy.upcoming}</h2>
      {shown.length ? <ul className={!past && shown.length > 1 ? "event-pair" : "divide-y divide-[#303824]/15"}>
        {shown.map((event, index) => <li key={event.id}><UpcomingEventCard event={event} lang={lang} index={index} past={past} today={today} selectedDate={selectedDate} /></li>)}
      </ul> : <p className="directory-notice">{selectedDate ? copy.noMatches : past ? copy.noPast : copy.noUpcoming}</p>}
    </section>
  );
}
export default memo(UpcomingEventsSection);
