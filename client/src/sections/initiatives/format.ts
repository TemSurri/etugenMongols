import type { Initiative } from "./contracts";
import type { Lang } from "../../context/language";

export function initiativeTitle(item: Initiative, lang: Lang) {
  return (lang === "mn" ? item.titleMn : item.titleEn) || item.titleEn || item.titleMn || item.slug;
}

// Local dates/hours describe the venue schedule, not an instant in the viewer's timezone.
export function formatDates(dates: string[], lang: Lang) {
  const formatter = new Intl.DateTimeFormat(lang === "mn" ? "mn-MN" : "en-CA", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
  return [...dates].sort().map(date => formatter.format(new Date(`${date}T12:00:00Z`))).join(" · ");
}

export function formatSession(start: string | null, end: string | null, lang: Lang) {
  if (!start) return "";
  const formatter = new Intl.DateTimeFormat(lang === "mn" ? "mn-MN" : "en-CA", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
  const format = (time: string) => formatter.format(new Date(`2000-01-01T${time}Z`));
  return end ? `${format(start)} – ${format(end)}` : format(start);
}
