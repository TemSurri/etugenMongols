import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { EventsContext } from "../hooks/useEventsContext";
import { getPublishedEvents, INITIATIVES_CHANGED } from "../../initiatives/api";
import type { Initiative } from "../../initiatives/contracts";

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<Initiative[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [refreshError, setRefreshError] = useState(false);
  const sequence = useRef(0);
  const ready = useRef(false);
  const lastLoaded = useRef(0);
  const pending = useRef<ReturnType<typeof getPublishedEvents> | null>(null);
  const reload = useCallback(async () => {
    const request = ++sequence.current;
    if (!ready.current) setLoading(true);
    setError(false); setRefreshError(false);
    const promise = pending.current ?? getPublishedEvents();
    pending.current = promise;
    try {
      const result = await promise;
      if (request === sequence.current) { setEvents(result); ready.current = true; lastLoaded.current = Date.now(); }
    } catch {
      if (request === sequence.current) {
        if (ready.current) setRefreshError(true); else setError(true);
      }
    } finally {
      if (pending.current === promise) pending.current = null;
      if (request === sequence.current) setLoading(false);
    }
  }, []);
  const invalidateRequests = useCallback(() => { sequence.current++; }, []);
  useEffect(() => {
    void reload();
    const refresh = () => { pending.current = null; void reload(); };
    const onFocus = () => { if (Date.now() - lastLoaded.current > 30_000) void reload(); };
    window.addEventListener(INITIATIVES_CHANGED, refresh);
    window.addEventListener("focus", onFocus);
    return () => {
      invalidateRequests();
      window.removeEventListener(INITIATIVES_CHANGED, refresh);
      window.removeEventListener("focus", onFocus);
    };
  }, [reload, invalidateRequests]);
  return <EventsContext.Provider value={{ events, loading, error, refreshError, reload }}>{children}</EventsContext.Provider>;
}
