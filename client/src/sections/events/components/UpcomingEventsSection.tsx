import { memo } from "react";

import { motion } from "framer-motion";

import { sectionMotion } from "../animations";

import { getEventGridClass } from "../helpers";

import type { EventsCopy, UpcomingEventItem } from "../types";

import UpcomingEventCard from "./UpcomingEventCard";
import { useEventsContext } from "../hooks/useEventsContext";
import { useLanguage } from "../../../context/useLanguage";

type Props = {
  events: UpcomingEventItem[];
  loading: boolean;
  error: boolean;
  copy: EventsCopy;
};

function UpcomingEventsSection({ events, loading, error, copy }: Props) {
  const { reload, refreshError } = useEventsContext();
  const { lang } = useLanguage();
  return (
    <motion.section
      variants={sectionMotion}
      aria-labelledby="upcoming-events-title"
      className="order-1 flex min-h-[560px] bg-[#fffaf0] px-6 pb-14 pt-38 text-[#303824] sm:px-8 sm:pb-16 sm:pt-36 md:px-10 lg:h-full lg:min-h-0 lg:items-center lg:px-14 lg:pb-12 lg:pt-24 xl:px-20"
    >
      <div className="mx-auto w-full max-w-[680px]">
        <h1
          id="upcoming-events-title"
          className="text-3xl font-normal leading-[1.08] tracking-tight sm:text-4xl md:text-5xl"
        >
          {copy.title}
        </h1>

        {loading ? (
          <div role="status" className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <span className="sr-only">{copy.loadingEvents}</span>
            {[0, 1].map(index => <div key={index} aria-hidden="true" className="overflow-hidden border border-[#303824]/15 bg-white"><div className="workspace-skeleton aspect-[16/10] !rounded-none" /><div className="space-y-4 p-5"><div className="workspace-skeleton h-3 w-2/3" /><div className="workspace-skeleton h-6 w-full" /><div className="workspace-skeleton h-3 w-1/2" /><div className="workspace-skeleton h-3 w-20" /></div></div>)}
          </div>
        ) : error ? (
          <div
            role="status"
            className="mt-8 max-w-lg border-l-2 border-[#8a7a45]/45 pl-4"
          >
            <p className="text-[14px] leading-7 text-[#59604d]">
              {copy.eventsError}
            </p>
            <button className="mt-3 text-sm underline" onClick={() => void reload()}>{lang === "mn" ? "Дахин оролдох" : "Try again"}</button>
          </div>
        ) : events.length > 0 ? (
          <div className={`mt-8 ${getEventGridClass(events.length)}`}>
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.42, delay: index * 0.06 }}
              >
                <UpcomingEventCard
                  event={event}
                  copy={copy}
                  index={index}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <p
            aria-live="polite"
            className="mt-8 max-w-lg text-[15px] leading-7 text-[#59604d]"
          >
            {copy.noEvents}
          </p>
        )}
        {refreshError && <p role="status" className="mt-4 text-xs text-[#667056]">{lang === "mn" ? "Мэдээллийг шинэчилж чадсангүй. Өмнөх мэдээллийг харуулж байна." : "Couldn’t refresh. Showing the last loaded events."}</p>}
      </div>
    </motion.section>
  );
}

export default memo(UpcomingEventsSection);
