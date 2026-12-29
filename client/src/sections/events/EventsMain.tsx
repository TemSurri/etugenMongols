import { ArrowRight, RefreshCw } from "lucide-react";
import "./eventsDirectory.css";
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
  const { upcoming, past } = groupEvents(events, today);
  const selectDate = (date: string) => {
    setSelectedDate(date);
    listRef.current?.focus({ preventScroll: true });
    listRef.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <DirectoryLayout title={text.title} aside={<>
      <section aria-labelledby="about-events-title" className="directory-about events-about -mx-4 -mt-4 p-4 sm:-mx-8 sm:-mt-8 sm:p-8 lg:-mx-6 lg:-mt-6 lg:p-6 xl:-mx-8 xl:-mt-8 xl:p-8">
        <h2 id="about-events-title">{text.aboutTitle}</h2>
        <p className="mt-3 text-sm leading-6">{text.aboutBody.split(/(\{naadam\}|\{winter\}|\{contact\})/).map((part, index) => {
          const linkStyle = "font-medium text-[#7d6324] underline underline-offset-4 transition-colors hover:text-[#303824]";
          if (part === "{contact}") return <Link key={index} to="/contact" className={linkStyle}>{text.contactLabel}</Link>;
          if (part !== "{naadam}" && part !== "{winter}") return part;
          const naadam = part === "{naadam}";
          return <a key={index} href={naadam ? "https://ich.unesco.org/en/RL/naadam-mongolian-traditional-festival-00395" : "https://blogs.tpl.ca/new_to_canada/2020/12/how-christmas-is-celebrated-in-canada/"} target="_blank" rel="noopener noreferrer" className={linkStyle}>
            {naadam ? text.naadamLabel : text.winterLabel}
            <span className="sr-only">{lang === "mn" ? " — шинэ цонхонд нээгдэнэ" : " — opens in a new tab"}</span>
          </a>;
        })}</p>
      </section>
      {!error && <div className="event-calendar">
        <EventCalendar events={events} lang={lang} today={today} selectedDate={selectedDate} onSelect={selectDate} loading={loading} error={error} />
      </div>}
      <Link to="/gallery" className="event-gallery">
        <img src="/images/gallery/winter2026/cover-low.webp" alt="" loading="lazy" />
        <p>{text.galleryIntro}</p>
        <span>{text.galleryLink} <ArrowRight size={17} aria-hidden="true" /></span>
      </Link>
    </>}>
          <div ref={listRef} tabIndex={-1} aria-label={text.title} className="directory-main flex h-full min-w-0 scroll-mt-28 flex-col gap-7">
            {selectedDate && <div role="status" className="flex flex-wrap items-center justify-between gap-2 border-b border-[#303824]/15 pb-3">
              <p className="text-sm font-medium">{text.onDate} · {formatDates([selectedDate], lang)}</p>
              <button type="button" className="min-h-11 text-sm text-[#7d6324] underline underline-offset-4" onClick={() => setSelectedDate(null)}>{text.all}</button>
            </div>}
            {refreshError && <p role="status" className="text-xs leading-5 text-[#667056]">{text.refreshError}</p>}
            {loading ? <section aria-labelledby="loading-events-title" aria-busy="true">
              <h2 id="loading-events-title" className="directory-heading">{text.upcoming}</h2>
              <div role="status"><span className="sr-only">{copy.loadingEvents}</span>
                <div aria-hidden="true" className="event-entry event-feature">
                  <div className="event-cover workspace-skeleton" />
                  <div className="event-summary space-y-4"><div className="workspace-skeleton h-3 w-2/3" /><div className="workspace-skeleton h-6 w-full" /><div className="workspace-skeleton h-3 w-1/2" /></div>
                </div>
              </div>
            </section> : error ? <section aria-labelledby="events-error-title">
              <h2 id="events-error-title" className="directory-heading">{text.upcoming}</h2>
              <div className="directory-notice">
                <p role="alert">{copy.eventsError}</p>
                <button type="button" onClick={() => void reload()}><RefreshCw size={15} aria-hidden="true" />{text.retry}</button>
              </div>
            </section> : <>
              <UpcomingEventsSection today={today} events={upcoming} lang={lang} selectedDate={selectedDate} />
              <UpcomingEventsSection today={today} events={past} lang={lang} past selectedDate={selectedDate} />
            </>}
            {!loading && <motion.div {...entrance} className="directory-support">
              <h2>{copy.involvedTitle}</h2>
              <div>
                <Link to="/get-involved/volunteer">{copy.volunteerButton}</Link>
                <Link to="/get-involved/donate">{text.donate}</Link>
                <Link to="/contact?type=SPONSORSHIP">{text.sponsor}</Link>
                <Link to="/contact?type=PARTNERSHIP">{text.partner}</Link>
              </div>
            </motion.div>}
          </div>
    </DirectoryLayout>
  );
}
export default memo(EventsMain);
