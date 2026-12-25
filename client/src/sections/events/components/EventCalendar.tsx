import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { DropdownChevron } from "../../../components/DropdownChevron";
import type { Lang, UpcomingEventItem } from "../types";
import { directoryCopy } from "../content/directoryCopy";
import { calendarDays, shiftMonth } from "../model/eventDirectory";
import { useEventEntrance } from "../hooks/useEventEntrance";

type Props = { events: Pick<UpcomingEventItem, "dates">[]; lang: Lang; today: string; selectedDate: string | null; onSelect: (date: string) => void; loading: boolean; error: boolean; program?: boolean; initialMonth?: string };

export default function EventCalendar({ events, lang, today, selectedDate, onSelect, loading, error, program = false, initialMonth }: Props) {
  const copy = { ...directoryCopy[lang], ...(program ? (lang === "mn" ? {
    calendar: "Хөтөлбөрийн хуанли", calendarHint: "Тэмдэглэсэн өдрийг сонгож огноог үзнэ үү.",
    eventDate: "Хөтөлбөртэй өдөр", noMonth: "Энэ сард хөтөлбөрийн өдөр товлогдоогүй байна.",
  } : {
    calendar: "Program calendar", calendarHint: "Select a marked day to view its date.",
    eventDate: "Program scheduled", noMonth: "No program dates scheduled this month.",
  }) : {}) };
  const entrance = useEventEntrance();
  const [month, setMonth] = useState(initialMonth ?? today.slice(0, 7));
  const eventDates = useMemo(() => new Set(events.flatMap(event => event.dates)), [events]);
  const days = calendarDays(month);
  const locale = lang === "mn" ? "mn-MN" : "en-CA";
  const format = (date: string, options: Intl.DateTimeFormatOptions) => new Date(date + "T12:00:00Z").toLocaleDateString(locale, { ...options, timeZone: "UTC" });
  const hasEvents = days.some(date => date.startsWith(month) && eventDates.has(date));
  return (
    <motion.section {...(program ? entrance : {})} aria-labelledby="event-calendar-title" className="mx-auto w-full max-w-sm">
      <h2 id="event-calendar-title" className="text-lg font-semibold">{copy.calendar}</h2>
      <div className="calendar-month mt-3 flex items-center justify-between gap-2">
        <p aria-live="polite" className="text-sm font-medium">{format(month + "-01", { month: "long", year: "numeric" })}</p>
        <div className="flex shrink-0">
          <button type="button" aria-label={copy.previous} className="flex h-11 w-10 items-center justify-center hover:bg-[#ece5d5]" onClick={() => setMonth(current => shiftMonth(current, -1))}><DropdownChevron className="rotate-90" /></button>
          <button type="button" aria-label={copy.next} className="flex h-11 w-10 items-center justify-center hover:bg-[#ece5d5]" onClick={() => setMonth(current => shiftMonth(current, 1))}><DropdownChevron className="-rotate-90" /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 text-center">
        {Array.from({ length: 7 }, (_, index) => <span key={index} className="py-2 text-[11px] text-[#667056]">{format("2024-01-0" + (index + 1), { weekday: "short" })}</span>)}
        {days.map(date => {
          const inMonth = date.startsWith(month);
          const available = inMonth && eventDates.has(date) && !loading && !error;
          const selected = date === selectedDate;
          const style = "relative flex min-h-11 min-w-0 items-center justify-center text-sm " + (selected ? "bg-[#303824] text-white" : available ? "font-semibold text-[#7d6324] hover:bg-[#ece5d5]" : inMonth ? "text-[#667056]" : "text-[#667056]/35");
          const content = <><span className={date === today ? "underline decoration-[#9a7b26] underline-offset-4" : ""}>{Number(date.slice(8))}</span>{available && <span aria-hidden="true" className={"absolute bottom-1 h-1 w-1 rounded-full " + (selected ? "bg-[#e0c779]" : "bg-[#9a7b26]")} />}</>;
          return available ? <button key={date} type="button" className={style} aria-pressed={selected} aria-current={date === today ? "date" : undefined} aria-label={format(date, { dateStyle: "full" }) + " · " + copy.eventDate} onClick={() => onSelect(date)}>{content}</button>
            : <span key={date} className={style} aria-current={date === today ? "date" : undefined}>{content}</span>;
        })}
      </div>
      <p className="mt-3 min-h-10 text-xs leading-5 text-[#667056]">{loading || error ? copy.calendarUnavailable : hasEvents ? copy.calendarHint : copy.noMonth}</p>
      {program && <button type="button" onClick={() => setMonth(today.slice(0, 7))} className="min-h-11 text-xs font-semibold text-[#7d6324] underline-offset-4 hover:underline">{copy.today}</button>}
    </motion.section>
  );
}
