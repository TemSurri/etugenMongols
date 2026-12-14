import { RequestLabel } from "../../../components/RequestLabel";
import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { DropdownChevron } from "../../../components/DropdownChevron";
import type { Lang } from "../../../context/language";
import type { Initiative } from "../../initiatives/contracts";
import { initiativeTitle } from "../../initiatives/format";
import { getInitiativeRegistrations, updateRegistration } from "../../registrations/api";
import type { Registration } from "../../registrations/contracts";
import { AdminDialog, Badge, Notice } from "./AdminUi";
import { buttonClass, inputClass, requestError, secondaryClass, tr } from "../model/adminUi";
import { WorkspaceSkeleton } from "../../../components/workspace/WorkspaceShell";
import RegistrationForm from "./RegistrationForm";

const PAGE_SIZE = 8;
export default function InitiativeRegistrations({ item, lang, onClose }: { item: Initiative; lang: Lang; onClose: () => void }) {
  const t = (en: string, mn: string) => tr(lang, en, mn);
  const [records, setRecords] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [loaded, setLoaded] = useState(false);
  const [success, setSuccess] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(0);
  const [editing, setEditing] = useState<Registration | "new" | null>(null);
  const [confirming, setConfirming] = useState<string | null>(null);
  const sequence = useRef(0);
  const actionLock = useRef(false);
  const load = useCallback(async () => {
    const request = ++sequence.current;
    setLoading(true); setError(null);
    try {
      const result = await getInitiativeRegistrations(item.id);
      if (sequence.current === request) { setRecords(result); setLoaded(true); }
    } catch (err) { if (sequence.current === request) setError(err); }
    finally { if (sequence.current === request) setLoading(false); }
  }, [item.id]);
  const invalidateRequests = useCallback(() => { sequence.current++; }, []);
  useEffect(() => { void load(); return invalidateRequests; }, [load, invalidateRequests]);

  function saved(record: Registration) {
    if (editing === "new") { setQuery(""); setStatus("ALL"); setPage(0); }
    setRecords(current => [record, ...current.filter(r => r.id !== record.id)]);
    setEditing(null); setConfirming(null);
    setSuccess(t("Registration saved.", "Бүртгэл хадгалагдлаа."));
    void load();
  }
  async function changeStatus(record: Registration) {
    if (actionLock.current) return;
    actionLock.current = true; setBusy(true); setError(null); setSuccess("");
    try { saved(await updateRegistration(record.id, { type: "UPDATE_STATUS", newStatus: record.status === "REGISTERED" ? "CANCELLED" : "REGISTERED" })); }
    catch (err) { setError(err); }
    finally { actionLock.current = false; setBusy(false); }
  }
  const search = query.trim().toLocaleLowerCase();
  const filtered = records.filter(record => (status === "ALL" || record.status === status) &&
    [record.id, record.firstName, record.lastName, `${record.firstName} ${record.lastName}`, record.email, ...record.registrants.map(p => `${p.firstName} ${p.lastName} ${p.email ?? ""}`)].some(value => value.toLocaleLowerCase().includes(search)));
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages - 1);
  const active = records.filter(r => r.status === "REGISTERED");

  const confirmation = records.find(record => record.id === confirming);
  return <AnimatePresence propagate mode="wait" initial={false}>{editing ? <RegistrationForm key={editing === "new" ? "new" : editing.id} initiativeId={item.id} registration={editing === "new" ? undefined : editing} lang={lang} onBusy={setBusy} onCancel={() => setEditing(null)} onSaved={saved} /> : <AdminDialog key="registration-list" title={`${t("Registrations", "Бүртгэлүүд")} · ${initiativeTitle(item, lang)}`} lang={lang} busy={busy} onClose={onClose} error={error == null ? null : requestError(error, lang)} notice={confirmation ? t("Confirm the status change for ", "Төлөв өөрчлөхийг баталгаажуулах: ") + confirmation.firstName + " " + confirmation.lastName + ". " + t("This does not issue a refund.", "Төлбөр буцаахгүй.") : undefined} actions={confirmation ? <>
      <button className={secondaryClass} disabled={busy} onClick={() => { setConfirming(null); setError(null); }}>{t("Cancel", "Болих")}</button>
      <button className={buttonClass} disabled={busy} onClick={() => void changeStatus(confirmation)}><RequestLabel busy={busy} pending={t("Saving…", "Хадгалж байна…")} idle={t("Confirm", "Батлах")} /></button>
    </> : undefined}>

    <div className="space-y-5">

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[[t("Registrations", "Бүртгэлүүд"), records.length], [t("Participants", "Оролцогчид"), records.reduce((n, r) => n + r.registrantCount, 0)], [t("Active registrations", "Идэвхтэй бүртгэл"), active.length], [t("Active participants", "Идэвхтэй оролцогчид"), active.reduce((n, r) => n + r.registrantCount, 0)]].map(([label, count]) => <div key={label} className="rounded-xl bg-[#f2eddf] p-3 sm:p-4">
          <p className="text-xs text-[#667056]">
            {label}
          </p>
          <p className="mt-1 text-2xl font-semibold">
            {loaded ? count : "—"}
          </p>
        </div>)}
      </div>
      {success && <Notice>
        {success}
      </Notice>}

      <div className="flex flex-wrap justify-between gap-3">
        <button className={secondaryClass} disabled={busy || loading} onClick={() => void load()}>
          <RequestLabel busy={loading} pending={t("Refreshing…","Шинэчилж байна…")} idle={t("Refresh", "Шинэчлэх")} />
        </button>
        <button className={buttonClass} disabled={busy || !!editing} onClick={() => { setEditing("new"); setConfirming(null); setSuccess(""); }}>+ {t("New registration", "Шинэ бүртгэл")}</button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input className={inputClass} type="search" aria-label={t("Search registrations", "Бүртгэл хайх")} placeholder={t("Search payees, participants, email or ID…", "Нэр, и-мэйл эсвэл ID-аар хайх…")} value={query} onChange={e => { setQuery(e.target.value); setPage(0); }} />
        <select className={`${inputClass} sm:max-w-48`} aria-label={t("Registration status", "Бүртгэлийн төлөв")} value={status} onChange={e => { setStatus(e.target.value); setPage(0); }}>
          <option value="ALL">
            {t("All statuses", "Бүх төлөв")}
          </option>
          <option value="REGISTERED">
            {t("Registered", "Бүртгэлтэй")}
          </option>
          <option value="CANCELLED">
            {t("Cancelled", "Цуцалсан")}
          </option>
        </select>
      </div>

      {!loading && !error && !filtered.length && <p className="py-10 text-center text-sm text-[#667056]">
        {records.length ? t("No registrations match your search.", "Хайлтад тохирох бүртгэл алга.") : t("No registrations yet. Add the first registration above.", "Бүртгэл алга. Дээрх товчоор бүртгэл нэмнэ үү.")}
      </p>}

      {!loaded && loading && <WorkspaceSkeleton variant="registrations" rows={3} />}
      <div aria-busy={loading} className="workspace-panel divide-y divide-[#303824]/10 overflow-hidden">
        {filtered.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE).map(record => <details key={record.id} className="group bg-white">

          <summary className="flex cursor-pointer flex-wrap items-start justify-between gap-3 p-4 transition-colors hover:bg-[#f8f6ef]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9a7b26]">
                {t("Payee", "Төлбөр төлөгч")}
              </p>
              <h3 className="mt-1 font-semibold">{record.firstName} {record.lastName}</h3>
              <p className="break-all text-sm text-[#667056]">
                {record.email}
              </p>
              <p className="mt-2 text-xs text-[#667056]">{new Date(record.createdAt).toLocaleDateString(lang === "mn" ? "mn-MN" : "en-CA")} · {record.registrantCount} {t("participants", "оролцогч")}</p>

            </div>
            <Badge active={record.status === "REGISTERED"}>
              {record.status === "REGISTERED" ? t("Registered", "Бүртгэлтэй") : t("Cancelled", "Цуцалсан")}
            </Badge>
            <span className="flex items-center gap-2 self-center text-xs text-[#667056]">
              {t("Details", "Дэлгэрэнгүй")}
              <DropdownChevron className="group-open:rotate-180" />
            </span>
          </summary>

          <div className="workspace-detail border-t border-[#303824]/10 bg-[#f8f6ef]/60 p-4">
            <p className="mb-3 break-all font-mono text-[10px] text-[#667056]">{record.id}</p>
            <p className="mb-2 text-xs font-semibold text-[#667056]">
              {t("Participants", "Оролцогчид")}
            </p>
            <ul className="divide-y divide-[#303824]/10">
              {record.registrants.map((person, index) => <li key={index} className="flex flex-col justify-between gap-1 py-2 text-sm sm:flex-row">
                <span>{index + 1}. {person.firstName} {person.lastName}</span>
                {person.email && <span className="break-all text-[#667056]">
                  {person.email}
                </span>}
              </li>)}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className={secondaryClass} disabled={busy || loading || !!editing} onClick={() => { setEditing(record); setConfirming(null); setSuccess(""); }}>
                {t("Edit participants", "Оролцогчдыг засах")}
              </button>
              <button className={secondaryClass} disabled={busy || loading || !!editing} onClick={() => setConfirming(record.id)}>
                {record.status === "REGISTERED" ? t("Cancel registration", "Бүртгэл цуцлах") : t("Restore registration", "Бүртгэл сэргээх")}
              </button>
            </div>



          </div>

        </details>)}
      </div>

      {!!filtered.length && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#303824]/10 pt-4">
        <p className="text-xs text-[#667056]">{filtered.length} {t("results", "үр дүн")} · {currentPage + 1} / {pages}</p>
        <div className="flex gap-2">
          <button className={secondaryClass} disabled={!currentPage} onClick={() => setPage(currentPage - 1)}>
            {t("Previous", "Өмнөх")}
          </button>
          <button className={secondaryClass} disabled={currentPage + 1 >= pages} onClick={() => setPage(currentPage + 1)}>
            {t("Next", "Дараах")}
          </button>
        </div>
      </div>}

    </div>

  </AdminDialog>}</AnimatePresence>;
}
