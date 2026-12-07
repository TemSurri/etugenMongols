import EventRegistration from "../components/EventRegistration";
import InitiativeImage from "../../../components/media/InitiativeImage";
import { initiativeCoverUrl, initiativeCoverAlt } from "../../initiatives/images";
import { COPY } from "../content/EventViewContent";
import { formatDates, formatSession, initiativeTitle } from "../../initiatives/format";

import { memo, useState, type ReactNode } from "react";
import EventCalendar from "../components/EventCalendar";
import { localDateKey } from "../model/eventDirectory";

import { Link } from "react-router-dom";

import { cubicBezier, motion, useReducedMotion, type Variants } from "framer-motion";

import type { ApiEvent, Lang } from "../types";

type EventViewProps = {
  event: ApiEvent;
  lang: Lang;
};

const easeOut = cubicBezier(0.22, 1, 0.36, 1);

const containerMotion: Variants = {
  hidden: {},

  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const itemMotion: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.8,
      ease: easeOut,
    },
  },
};

const softItemMotion: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.65,
      ease: easeOut,
    },
  },
};

function getGoogleMapsUrl(location?: string | null) {
  if (!location) {
    return null;
  }

  return (
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(location)
  );
}

function EventView({ event, lang }: EventViewProps) {
  const copy = COPY[lang];
  const isProgram = event.type === "PROGRAM";
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const today = localDateKey();
  const sortedDates = [...event.dates].sort();
  const firstDate = sortedDates.find(date => date >= today) ?? sortedDates[0];
  const reducedMotion = useReducedMotion();

  const title = initiativeTitle(event, lang);

  const description = (lang === "mn" ? event.descriptionMn : event.descriptionEn) || event.descriptionEn || event.descriptionMn;

  const backgroundImage = initiativeCoverUrl(event.coverImage);

  const date = formatDates(event.dates, lang);

  const time = formatSession(event.startTime, event.endTime, lang);

  const googleMapsUrl = getGoogleMapsUrl(event.location);

  return (
    <main
      className="
        min-h-screen
        bg-white
        text-[#27301d]
      "
    >
      <section
        className="
          relative
          min-h-[620px]
          overflow-hidden
          bg-[#182010]
        "
      >
        <motion.div
          initial={reducedMotion ? false : {
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.9,
            ease: easeOut,
          }}
          className="
            absolute
            inset-0
            h-full
            w-full
            select-none
            object-cover
            object-center
            saturate-[1.03]
            contrast-[1.03]
          "
        ><InitiativeImage src={backgroundImage} lang={lang} alt={initiativeCoverAlt(event, lang)} loading="eager" fetchPriority="high" decoding="async" draggable={false} className="h-full w-full object-cover object-center" /></motion.div>

        <motion.div
          initial={reducedMotion ? false : {
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.7,
            ease: easeOut,
          }}
          className="
            pointer-events-none
            absolute
            inset-0
            bg-[#11180c]/68
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-linear-to-b
            from-black/20
            via-black/5
            to-black/45
          "
        />

        <motion.div
          variants={containerMotion}
          initial={reducedMotion ? false : "hidden"}
          animate="show"
          className="
            relative
            z-10
            mx-auto
            max-w-5xl
            px-5
            pb-20
            pt-36
            sm:px-6
            md:pt-40
            lg:px-8
          "
        >
          <motion.div variants={itemMotion}>
            <Link
              to={isProgram ? "/programs" : "/events"}
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.2em]
                text-white/70
                transition-colors
                hover:text-white
              "
            >
              ← {isProgram ? (lang === "mn" ? "Хөтөлбөрүүд рүү буцах" : "Back to Programs") : copy.back}
            </Link>
          </motion.div>

          <div
            className="
              mt-10
              max-w-3xl
            "
          >
            <motion.h1
              variants={itemMotion}
              className="
                text-4xl
                font-semibold
                leading-tight
                tracking-tight
                text-white
                sm:text-5xl
                lg:text-6xl
              "
            >
              {title}
            </motion.h1>

            <motion.div
              variants={itemMotion}
              className="
                mt-8
                max-w-2xl
                border-l-2
                border-white/30
                pl-5
                sm:pl-6
              "
            >
              <motion.div
                variants={containerMotion}
                className="
                  grid
                  gap-x-10
                  gap-y-5
                  sm:grid-cols-2
                "
              >
                {!isProgram && <motion.div variants={softItemMotion}>
                  <Info label={copy.date} value={date} />
                </motion.div>}

                <motion.div variants={softItemMotion}>
                  <Info label={copy.time} value={time} />
                </motion.div>
              </motion.div>

              {event.location && (
                <motion.div
                  variants={softItemMotion}
                  className="
                    mt-5
                  "
                >
                  <Info
                    label={copy.location}
                    value={
                      <>
                        {event.location}

                        {googleMapsUrl && (
                          <>
                            <br />

                            <a
                              href={googleMapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="
                                mt-1
                                inline-block
                                text-[#e0c56f]
                                underline
                                underline-offset-4
                                transition-colors
                                hover:text-white
                              "
                            >
                              {copy.maps} →
                            </a>
                          </>
                        )}
                      </>
                    }
                  />
                </motion.div>
              )}

              <EventRegistration key={event.id} event={event} lang={lang} />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {isProgram && <section className="bg-[#fffaf0] px-5 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
          <motion.div initial={reducedMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: easeOut }} className="min-w-0">
            <SectionTitle>{copy.about}</SectionTitle>
            <p className="mt-4 whitespace-pre-line break-words text-[14px] leading-7 text-black/72">{description}</p>
          </motion.div>
          <div className="mx-auto w-full min-w-0 max-w-sm">
          <EventCalendar events={[event]} lang={lang} today={today} selectedDate={selectedDate} onSelect={setSelectedDate} loading={false} error={false} program initialMonth={firstDate?.slice(0, 7)} />
          <div className="mt-5 border-t border-[#303824]/15 pt-5">
            <SectionTitle>{copy.date}</SectionTitle>
            {sortedDates.length ? <ul className="mt-3 flex flex-wrap gap-2">
              {sortedDates.map(day => <li key={day}>
                <time dateTime={day} className={`inline-block border px-3 py-1.5 text-sm ${day === selectedDate ? "border-[#303824] bg-[#303824] text-white" : "border-[#9a7b26]/25 bg-[#f5efdf] text-[#7d6324]"}`}>
                  {new Date(`${day}T12:00:00Z`).toLocaleDateString(lang === "mn" ? "mn-MN" : "en-CA", { month: "short", day: "numeric", timeZone: "UTC" })}
                </time>
              </li>)}
            </ul> : <p className="mt-3 text-sm text-[#667056]">{lang === "mn" ? "Өдрийг удахгүй зарлана" : "Dates to be announced"}</p>}
          </div>
          </div>
        </div>
      </section>}

      {!isProgram && <motion.section
        initial={reducedMotion ? false : {
          opacity: 0,
          y: 18,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={{
          duration: 0.8,
          ease: easeOut,
        }}
        className="
          bg-white
        "
      >
        <div
          className="
            mx-auto
            max-w-5xl
            px-5
            py-14
            sm:px-6
            lg:px-8
            lg:py-16
          "
        >
          <div
            className="
              max-w-3xl
            "
          >
            <SectionTitle>{copy.about}</SectionTitle>

            <p
              className="
                mt-4
                whitespace-pre-line
                text-[14px]
                leading-7
                text-black/72
              "
            >
              {description}
            </p>
          </div>
        </div>
      </motion.section>}
    </main>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2
      className="
        text-[10px]
        font-semibold
        uppercase
        tracking-[0.22em]
        text-[#9a7b26]
      "
    >
      {children}
    </h2>
  );
}

function Info({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <p
        className="
          text-[10px]
          font-semibold
          uppercase
          tracking-[0.16em]
          text-[#d8bd63]
        "
      >
        {label}
      </p>

      <div
        className="
          mt-1
          text-[15px]
          font-medium
          leading-6
          text-white
        "
      >
        {value}
      </div>
    </div>
  );
}

export default memo(EventView);
