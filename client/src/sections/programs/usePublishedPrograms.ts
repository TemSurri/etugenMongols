import { useCallback, useEffect, useRef, useState } from "react";
import { getPublishedPrograms, INITIATIVES_CHANGED } from "../initiatives/api";
import type { Initiative } from "../initiatives/contracts";

export function usePublishedPrograms() {
  const [items, setItems] = useState<Initiative[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const loaded = useRef(false);
  const sequence = useRef(0);
  const pending = useRef<ReturnType<typeof getPublishedPrograms> | null>(null);
  const invalidateRequests = useCallback(() => { sequence.current++; }, []);
  const reload = useCallback(async () => {
    const version = ++sequence.current;
    if (!loaded.current) setLoading(true);
    setError(false);
    const request = pending.current ?? getPublishedPrograms();
    pending.current = request;
    try {
      const result = await request;
      if (version === sequence.current) { setItems(result); loaded.current = true; }
    } catch { if (version === sequence.current) setError(true); }
    finally {
      if (pending.current === request) pending.current = null;
      if (version === sequence.current) setLoading(false);
    }
  }, []);
  useEffect(() => {
    void reload();
    const refresh = () => { pending.current = null; void reload(); };
    window.addEventListener(INITIATIVES_CHANGED, refresh);
    return () => { invalidateRequests(); window.removeEventListener(INITIATIVES_CHANGED, refresh); };
  }, [reload, invalidateRequests]);
  return { items, loading, error, hasLoaded: loaded.current, reload };
}
