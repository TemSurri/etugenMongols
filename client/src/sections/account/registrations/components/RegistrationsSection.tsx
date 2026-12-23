import { useMemo, useState } from "react";
import { RefreshCw, Search } from "lucide-react";
import { useLanguage } from "../../../../context/useLanguage";
import { WorkspaceSkeleton } from "../../../../components/workspace/WorkspaceShell";
import { useEventsContext } from "../../../events/hooks/useEventsContext";
import { usePublishedPrograms } from "../../../programs/usePublishedPrograms";
import { initiativeTitle } from "../../../initiatives/format";
import { useUserRegistrations } from "../hooks/useUserRegistrations";
import { RegistrationEventCard } from "./RegistrationEventCard";

interface RegistrationsSectionCopy {
  title: string; description: string; loading: string; error: string; retry: string;
  emptyTitle: string; emptyBody: string; attendees: string; registration: string;
  registrations: string; registered: string; cancelled: string; eventDate: string; location: string;
}
export function RegistrationsSection({ copy }: { copy: RegistrationsSectionCopy }) {
  const { lang } = useLanguage();
  const account = useUserRegistrations();
  const events = useEventsContext();
  const programs = usePublishedPrograms();
  const { registrations, error } = account;
  const initiatives = useMemo(() => new Map(
    [...events.events, ...programs.items].map(item => [item.id, item])
  ), [events.events, programs.items]);
  const waiting = registrations.length > 0 && (events.loading || programs.loading);
  const loading = account.loading || waiting;
  const loaded = account.loaded && !waiting;
  const reload = () => Promise.all([account.reload(), events.reload(), programs.reload()]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("ALL");
  const groups = useMemo(() => {
    const grouped = new Map<string, typeof registrations>();
    const search = query.trim().toLocaleLowerCase();
    for (const record of registrations) {
      const initiative = initiatives.get(record.initiativeId);
      const searchable = [record.id, record.firstName, record.lastName, record.email, ...record.registrants.map(p => `${p.firstName} ${p.lastName}`), initiative ? initiativeTitle(initiative, lang) : ""].join(" ").toLocaleLowerCase();
      if ((status !== "ALL" && record.status !== status) || !searchable.includes(search)) continue;
      const group = grouped.get(record.initiativeId) ?? [];
      group.push(record); grouped.set(record.initiativeId, group);
    }
    return [...grouped.entries()];
  }, [registrations, initiatives, lang, query, status]);
  return <section className="workspace-panel p-5 sm:p-7" aria-busy={loading}>

    <div className="flex flex-wrap items-start justify-between gap-3">

      <div>
        <h2 className="text-lg font-semibold">
          {copy.title}
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[#667056]">
          {copy.description}
        </p>
      </div>

      <button className="workspace-button-secondary" disabled={loading} onClick={() => void reload()}>
        <RefreshCw size={14} aria-hidden="true" className={loading ? "motion-safe:animate-spin" : ""} />
        {lang === "mn" ? "Шинэчлэх" : "Refresh"}
      </button>

    </div>

    <div className="mt-5 flex flex-col gap-3 sm:flex-row">

      <label className="relative block flex-1">
        <span className="sr-only">
          {lang === "mn" ? "Бүртгэл хайх" : "Search registrations"}
        </span>
        <Search size={15} className="absolute left-3 top-3 text-[#667056]" aria-hidden="true" />
        <input className="w-full rounded-lg border border-[#27301d]/20 bg-white py-2.5 pl-9 pr-3 text-sm" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={lang === "mn" ? "Нэр, арга хэмжээ, хөтөлбөр хайх" : "Search names, events or programs"} />
      </label>

      <select className="rounded-lg border border-[#27301d]/20 bg-white px-3 py-2.5 text-sm" value={status} aria-label={lang === "mn" ? "Төлөв" : "Status"} onChange={e => setStatus(e.target.value)}>
        <option value="ALL">
          {lang === "mn" ? "Бүх төлөв" : "All statuses"}
        </option>
        <option value="REGISTERED">
          {copy.registered}
        </option>
        <option value="CANCELLED">
          {copy.cancelled}
        </option>
      </select>

    </div>

    <p role="status" className="request-shimmer min-h-8 pt-2 text-xs text-[#667056]">
      {loading && loaded ? copy.loading : ""}
    </p>

    <div className="min-h-64 space-y-4">

      {error && <div role="alert" className="rounded-lg border border-[#8b4a42]/20 bg-[#fff4ee] p-4 text-sm text-[#8b4a42]">
        <p>
          {copy.error}
        </p>
        <button className="mt-2 font-medium underline" disabled={loading} onClick={() => void reload()}>
          {copy.retry}
        </button>
      </div>}

      {loaded && registrations.length > 0 && (programs.error || events.error || events.refreshError) && (
        <p role="alert" className="text-sm text-[#8b4a42]">
          {lang === "mn" ? "Зарим мэдээллийг ачаалж чадсангүй. Дахин шинэчилнэ үү." : "Some initiative details could not be loaded. Select Refresh to try again."}
        </p>
      )}

      {!loaded && loading && <WorkspaceSkeleton variant="registrations" rows={3} />}

      {loaded && !groups.length && !error && <div className="py-12 text-center">
        <h3 className="font-semibold">
          {registrations.length ? (lang === "mn" ? "Тохирох бүртгэл алга" : "No matching registrations") : copy.emptyTitle}
        </h3>
        <p className="mt-2 text-sm text-[#667056]">
          {registrations.length ? (lang === "mn" ? "Хайлтаа өөрчилнө үү." : "Try another search or status.") : copy.emptyBody}
        </p>
      </div>}

      {loaded && groups.map(([id, records]) => <RegistrationEventCard key={id} registrations={records} initiative={initiatives.get(id)} lang={lang} />)}

    </div>

  </section>;
}
