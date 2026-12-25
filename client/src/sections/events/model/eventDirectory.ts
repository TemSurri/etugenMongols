export function localDateKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

export function nextEventDate(dates: string[], today: string) {
  return dates.filter(date => date >= today).sort()[0];
}

export function groupEvents<T extends { dates: string[] }>(events: T[], today: string) {
  const isPast = (event: T) => event.dates.length > 0 && event.dates.every(date => date < today);
  const next = (event: T) => nextEventDate(event.dates, today) ?? "9999-12-31";
  const last = (event: T) => [...event.dates].sort().at(-1) ?? "";
  return {
    upcoming: events.filter(event => !isPast(event)).sort((a, b) => next(a).localeCompare(next(b))),
    past: events.filter(isPast).sort((a, b) => last(b).localeCompare(last(a))),
  };
}

// UTC arithmetic keeps date-only calendar cells stable across daylight saving changes.
export function calendarDays(month: string) {
  const first = new Date(month + "-01T12:00:00Z");
  const offset = (first.getUTCDay() + 6) % 7;
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(first);
    date.setUTCDate(1 - offset + index);
    return date.toISOString().slice(0, 10);
  });
}

export function shiftMonth(month: string, amount: number) {
  const date = new Date(month + "-01T12:00:00Z");
  date.setUTCMonth(date.getUTCMonth() + amount);
  return date.toISOString().slice(0, 7);
}
