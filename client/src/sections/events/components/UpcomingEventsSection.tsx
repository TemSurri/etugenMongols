import { motion } from "framer-motion";
import { useEventEntrance } from "../hooks/useEventEntrance";
import { memo, useState } from "react";
import type { Lang, UpcomingEventItem } from "../types";
import { directoryCopy } from "../content/directoryCopy";
import UpcomingEventCard from "./UpcomingEventCard";

type Props = { events: UpcomingEventItem[]; lang: Lang; past?: boolean; searchQuery?: string; searching?: boolean; selectedDate: string | null };
const PAGE_SIZE = 4;

function UpcomingEventsSection({ events, lang, past = false, searching = false, searchQuery = "", selectedDate }: Props) {
  const entrance = useEventEntrance();
  const copy = directoryCopy[lang];
  const [pagination, setPagination] = useState({ date: selectedDate, query: searchQuery, count: PAGE_SIZE });
  const count = pagination.date === selectedDate && pagination.query === searchQuery ? pagination.count : PAGE_SIZE;
  const shown = selectedDate ? events.filter(event => event.dates.includes(selectedDate)) : events;
  const id = past ? "past-events-title" : "upcoming-events-title";
  return (
    <section aria-labelledby={id}>
      <motion.h2 {...entrance} id={id} className="border-b border-[#303824]/15 pb-4 text-xl font-semibold tracking-tight sm:text-2xl">{past ? copy.past : copy.upcoming}</motion.h2>
      {shown.length ? <ul className="mt-4 space-y-3">
        {shown.slice(0, count).map((event, index) => <li key={event.id}><UpcomingEventCard event={event} lang={lang} index={index} past={past} /></li>)}
      </ul> : <p className="py-7 text-sm leading-6 text-[#667056]">{searching ? (lang === "mn" ? "Таны хайлтад тохирох арга хэмжээ олдсонгүй." : "No events match your search.") : selectedDate ? copy.noMatches : past ? copy.noPast : copy.noUpcoming}</p>}
      {shown.length > count && <button type="button" className="mt-2 inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold text-[#7d6324] underline-offset-4 hover:underline"
        onClick={() => setPagination({ date: selectedDate, query: searchQuery, count: count + PAGE_SIZE })}>{copy.more}</button>}
    </section>
  );
}
export default memo(UpcomingEventsSection);
