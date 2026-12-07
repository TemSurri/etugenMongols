import DirectorySearch from "../../components/public/DirectorySearch";
import DirectoryLayout from "../../components/public/DirectoryLayout";
import { memo, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEvents } from "./hooks/useEvents";
import { usePublishedEvents } from "./hooks/usePublishedEvents";
import { useEventsContext } from "./hooks/useEventsContext";
import UpcomingEventsSection from "./components/UpcomingEventsSection";
import EventCalendar from "./components/EventCalendar";
import { directoryCopy } from "./content/directoryCopy";
import { groupEvents, localDateKey } from "./model/eventDirectory";
import { formatDates } from "../initiatives/format";
import type { EventsMainProps } from "./types";
import { useEventEntrance } from "./hooks/useEventEntrance";

function EventsMain({ lang }: EventsMainProps) {
  const { copy } = useEvents(lang);
  const text = directoryCopy[lang];
  const entrance = useEventEntrance();
  const { events, loading, error } = usePublishedEvents(lang);
  const { reload, refreshError } = useEventsContext();
  const [query, setQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [today, setToday] = useState(localDateKey);
  const listRef = useRef<HTMLDivElement>(null);
  // Keep date classification current if the page stays open overnight.
  useEffect(() => {
    const update = () => setToday(localDateKey());
    const interval = window.setInterval(update, 60_000);
    window.addEventListener("focus", update);
    return () => { window.clearInterval(interval); window.removeEventListener("focus", update); };
  }, []);
  const search = query.trim().toLocaleLowerCase();
  const matchingEvents = events.filter(event => [event.title, event.location, event.date, ...event.dates].some(value => value?.toLocaleLowerCase().includes(search)));
  const { upcoming, past } = groupEvents(matchingEvents, today);
  const selectDate = (date: string) => {
    setSelectedDate(date);
    listRef.current?.focus({ preventScroll: true });
    listRef.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <DirectoryLayout title={text.title} aside={<>
      <motion.section {...entrance} aria-labelledby="about-events-title">
        <h2 id="about-events-title" className="text-xl font-semibold tracking-tight">{text.aboutTitle}</h2>
        <p className="mt-3 text-sm leading-6 text-[#667056]">{text.aboutBody.split(/(\{naadam\}|\{winter\})/).map((part, index) => {
          if (part !== "{naadam}" && part !== "{winter}") return part;
          const naadam = part === "{naadam}";
          return <a key={index} href={naadam ? "https://ich.unesco.org/en/RL/naadam-mongolian-traditional-festival-00395" : "https://blogs.tpl.ca/new_to_canada/2020/12/how-christmas-is-celebrated-in-canada/"} target="_blank" rel="noopener noreferrer" className="font-medium text-[#7d6324] underline underline-offset-4 transition-colors hover:text-[#303824]">
            {naadam ? text.naadamLabel : text.winterLabel}
            <span className="sr-only">{lang === "mn" ? " — шинэ цонхонд нээгдэнэ" : " — opens in a new tab"}</span>
          </a>;
        })}</p>
      </motion.section>
      <div className="border-t border-[#303824]/15 pt-7">
        <EventCalendar events={events} lang={lang} today={today} selectedDate={selectedDate} onSelect={selectDate} loading={loading} error={error} />
      </div>
    </>}>
          <div ref={listRef} tabIndex={-1} aria-label={text.title} className="min-w-0 scroll-mt-28 space-y-9">
            <DirectorySearch value={query} onChange={setQuery} label={lang === "mn" ? "Арга хэмжээ хайх" : "Search events"} lang={lang} />
            {selectedDate && <div role="status" className="flex flex-wrap items-center justify-between gap-2 border-b border-[#303824]/15 pb-3">
              <p className="text-sm font-medium">{text.onDate} · {formatDates([selectedDate], lang)}</p>
              <button type="button" className="min-h-11 text-sm text-[#7d6324] underline underline-offset-4" onClick={() => setSelectedDate(null)}>{text.all}</button>
            </div>}
            {refreshError && <p role="status" className="text-xs leading-5 text-[#667056]">{text.refreshError}</p>}
            {loading ? <section aria-labelledby="loading-events-title" aria-busy="true">
              <h2 id="loading-events-title" className="border-b border-[#303824]/15 pb-4 text-xl font-semibold sm:text-2xl">{text.upcoming}</h2>
              <div role="status" className="mt-4 space-y-3"><span className="sr-only">{copy.loadingEvents}</span>
                {[0, 1, 2, 3].map(index => <div key={index} aria-hidden="true" className="flex items-center gap-3 border border-[#303824]/15 bg-white/60 p-3 sm:gap-5 sm:p-4">
                  <div className="workspace-skeleton h-22 w-22 shrink-0 sm:h-26 sm:w-34" />
                  <div className="min-w-0 flex-1 space-y-3"><div className="workspace-skeleton h-3 w-2/3" /><div className="workspace-skeleton h-5 w-full" /><div className="workspace-skeleton h-3 w-1/2" /></div>
                </div>)}
              </div>
            </section> : error ? <div role="alert" className="min-h-56 py-4">
              <h2 className="text-xl font-semibold">{text.upcoming}</h2>
              <p className="mt-4 text-sm leading-6 text-[#667056]">{copy.eventsError}</p>
              <button type="button" className="mt-2 min-h-11 text-sm font-semibold text-[#7d6324] underline underline-offset-4" onClick={() => void reload()}>{text.retry}</button>
            </div> : <>
              <UpcomingEventsSection searchQuery={search} searching={!!search} events={upcoming} lang={lang} selectedDate={selectedDate} />
              <UpcomingEventsSection searchQuery={search} searching={!!search} events={past} lang={lang} past selectedDate={selectedDate} />
            </>}
            <motion.div {...entrance} className="border-t border-[#303824]/15 pt-5">
              <p className="text-sm leading-6 text-[#667056]">{copy.involvedTitle}</p>
              <div className="mt-1 flex flex-wrap gap-x-6">
                <Link className="inline-flex min-h-11 items-center text-xs font-semibold text-[#7d6324] hover:underline" to="/get-involved/volunteer">{copy.volunteerButton}</Link>
                <Link className="inline-flex min-h-11 items-center text-xs font-semibold text-[#7d6324] hover:underline" to="/get-involved/donate">{copy.donateButton}</Link>
                <Link className="inline-flex min-h-11 items-center text-xs font-semibold text-[#3b5128] hover:underline" to="/gallery">{lang === "mn" ? "Зургийн сан үзэх" : "See gallery"}</Link>
              </div>
            </motion.div>
          </div>
    </DirectoryLayout>
  );
}
export default memo(EventsMain);
