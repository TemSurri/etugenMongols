import { useMemo } from "react";
import { useEventsContext } from "./useEventsContext";
import { EVENT_IMAGES } from "../constants";
import { formatDates, formatSession, initiativeTitle } from "../../initiatives/format";
import type { Lang, UpcomingEventItem } from "../types";

export function usePublishedEvents(lang: Lang) {
  const { events, loading, error } = useEventsContext();
  const publishedEvents = useMemo<UpcomingEventItem[]>(() => events
    .filter(item => item.published && item.type === "EVENT")
    .slice().sort((a, b) => ([...a.dates].sort()[0] ?? "9999").localeCompare([...b.dates].sort()[0] ?? "9999"))
    .map(item => ({
      id: item.id, slug: item.slug, title: initiativeTitle(item, lang),
      imageSrc: item.coverImage ?? EVENT_IMAGES.fallback,
      imageAlt: (lang === "mn" ? item.coverImageAltMn : item.coverImageAltEn) ?? initiativeTitle(item, lang),
      date: formatDates(item.dates, lang), time: formatSession(item.startTime, item.endTime, lang),
      location: item.location ?? undefined, registerable: item.registerable, registrationCost: item.registrationCost,
      href: `/events/${item.slug}`,
    })), [events, lang]);
  return { events: publishedEvents, loading, error };
}
