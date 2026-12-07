import { useId, useState } from "react";
import { DropdownChevron } from "../../../components/DropdownChevron";
import type { Lang } from "../../../context/language";
import { calendarDays, localDateKey, shiftMonth } from "../../events/model/eventDirectory";
import { formatDates } from "../../initiatives/format";

export function MultiDateCalendar({ dates, onChange, lang }: { dates: string[]; onChange: (dates: string[]) => void; lang: Lang }) {
  const [month, setMonth] = useState(() => [...dates].sort()[0]?.slice(0, 7) ?? localDateKey().slice(0, 7));
  const titleId = useId();
  const t = (en: string, mn: string) => lang === "mn" ? mn : en;
  const locale = lang === "mn" ? "mn-MN" : "en-CA";
  const format = (date: string, options: Intl.DateTimeFormatOptions) => new Date(date + "T12:00:00Z").toLocaleDateString(locale, { ...options, timeZone: "UTC" });
  const toggle = (date: string) => onChange(dates.includes(date) ? dates.filter(value => value !== date) : [...dates, date].sort());
  return <div data-field="dates" tabIndex={-1} role="group" aria-labelledby={titleId} className="space-y-4">
    <h4 id={titleId} className="text-sm font-semibold">{t("Select session dates", "Хичээллэх өдрүүдийг сонгох")}</h4>
    <p className="text-xs leading-5 text-[#667056]">{t("Select any dates, across one or more months. Select a day again to remove it.", "Нэг эсвэл олон сараас өдрүүд сонгоно уу. Сонгосон өдрийг дахин дарж хасна.")}</p>
    <div className="max-w-md border border-[#303824]/20 bg-white p-3 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <button type="button" className="flex h-11 w-11 items-center justify-center hover:bg-[#f3eedf]" aria-label={t("Previous month", "Өмнөх сар")} onClick={() => setMonth(current => shiftMonth(current, -1))}><DropdownChevron className="rotate-90" /></button>
        <p aria-live="polite" className="text-center text-sm font-semibold">{format(month + "-01", { month: "long", year: "numeric" })}</p>
        <button type="button" className="flex h-11 w-11 items-center justify-center hover:bg-[#f3eedf]" aria-label={t("Next month", "Дараагийн сар")} onClick={() => setMonth(current => shiftMonth(current, 1))}><DropdownChevron className="-rotate-90" /></button>
      </div>
      <div className="grid grid-cols-7 text-center">
        {Array.from({ length: 7 }, (_, index) => <span key={index} className="py-2 text-xs text-[#667056]">{format("2024-01-0" + (index + 1), { weekday: "short" })}</span>)}
        {calendarDays(month).map(date => <button key={date} type="button" disabled={!date.startsWith(month)} aria-pressed={dates.includes(date)} aria-label={format(date, { dateStyle: "full" })}
          onClick={() => toggle(date)} className={"min-h-11 min-w-0 text-sm transition-colors disabled:opacity-25 " + (dates.includes(date) ? "bg-[#303824] font-semibold text-white hover:bg-[#4e593c]" : "hover:bg-[#eee8da]")}>{Number(date.slice(8))}</button>)}
      </div>
    </div>
    <p role="status" className="text-sm font-medium">{t("Selected days", "Сонгосон өдрүүд")}: {dates.length}</p>
    {dates.length > 0 && <ul className="flex flex-wrap gap-2">{[...dates].sort().map(date => <li key={date}><button type="button" onClick={() => toggle(date)} className="min-h-10 border border-[#303824]/20 bg-white px-3 text-xs hover:bg-[#f3eedf]" aria-label={t("Remove ", "Хасах: ") + formatDates([date], lang)}>{formatDates([date], lang)} <span aria-hidden="true">×</span></button></li>)}</ul>}
  </div>;
}
