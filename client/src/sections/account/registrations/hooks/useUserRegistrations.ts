import { useCallback, useEffect, useRef, useState } from "react";
import { getUserRegistrations } from "../api/registrationsApi";
import type { UserEventRegistration } from "../types/registrationTypes";

export function useUserRegistrations() {
  const [registrations, setRegistrations] = useState<UserEventRegistration[]>([]);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const sequence = useRef(0);
  const pending = useRef<ReturnType<typeof getUserRegistrations> | null>(null);
  const load = useCallback(async () => {
    const version = ++sequence.current;
    setLoading(true); setError(false);
    const request = pending.current ?? getUserRegistrations();
    pending.current = request;
    try {
      const result = await request;
      if (version === sequence.current) { setRegistrations(result); setLoaded(true); }
    } catch {
      if (version === sequence.current) setError(true);
    } finally {
      if (pending.current === request) pending.current = null;
      if (version === sequence.current) setLoading(false);
    }
  }, []);
  const invalidate = useCallback(() => { sequence.current++; }, []);
  useEffect(() => { void load(); return invalidate; }, [load, invalidate]);
  return { registrations, loading, loaded, error, reload: load };
}
