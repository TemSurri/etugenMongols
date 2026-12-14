export type DateFilter = 'ALL' | 'UPCOMING' | 'PAST';
// Initiative dates are Calgary calendar dates, not UTC instants. Today's events
// remain upcoming; undated drafts appear only under All dates.
export function matchesDateFilter(dates: readonly string[], filter: DateFilter, now = new Date()): boolean {
 if (filter === 'ALL') return true;
 if (!dates.length) return false;
 const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'America/Edmonton',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 const part=(type:string)=>parts.find(p=>p.type===type)!.value;
 const today=part('year')+'-'+part('month')+'-'+part('day');
 const upcoming=dates.some(date=>date >= today);
 return filter === 'UPCOMING' ? upcoming : !upcoming;
}
