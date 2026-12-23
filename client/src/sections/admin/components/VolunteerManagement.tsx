import { useEffect, useRef, useState } from "react";
import { ChevronRight, RefreshCw } from "lucide-react";
import { RequestLabel } from "../../../components/RequestLabel";
import { WorkspaceSkeleton } from "../../../components/workspace/WorkspaceShell";
import type { Lang } from "../../../context/language";
import {
  deleteVolunteer, getVolunteer, listVolunteers, updateVolunteerStatus,
  type VolunteerFilter, type VolunteerPage, type VolunteerProfile,
} from "../../involvement/volunteerApi";
import { buttonClass, requestError, secondaryClass, tr } from "../model/adminUi";
import { AdminDialog, Badge, Notice } from "./AdminUi";

const filters = ["ALL", "SUBMITTED", "APPROVED"] as const;

export default function VolunteerManagement({ lang, active }: { lang: Lang; active: boolean }) {
  const [filter, setFilter] = useState<VolunteerFilter>("ALL");
  const [page, setPage] = useState<VolunteerPage>();
  const [profile, setProfile] = useState<VolunteerProfile>();
  const [confirm, setConfirm] = useState(false);
  const [operation, setOperation] = useState("initial");
  const [error, setError] = useState("");
  const [deleted, setDeleted] = useState(false);
  const lock = useRef(false);
  const pending = useRef<Promise<VolunteerPage> | null>(null);
  const busy = !!operation;
  const t = (en: string, mn: string) => tr(lang, en, mn);
  const labels = {
    ALL: t("All", "Бүгд"),
    SUBMITTED: t("Submitted", "Ирүүлсэн"),
    APPROVED: t("Approved", "Зөвшөөрсөн"),
  };
  const date = (value: string) => new Date(value).toLocaleString(lang === "mn" ? "mn-MN" : "en-CA", {
    dateStyle: "medium", timeStyle: "short",
  });

  useEffect(() => {
    let cancelled = false;
    const request = pending.current ?? listVolunteers(filter);
    pending.current = request;
    void request.then(result => {
      if (!cancelled) setPage(result);
    }).catch(() => {
      if (!cancelled) setError("load");
    }).finally(() => {
      if (pending.current === request) pending.current = null;
      if (!cancelled) setOperation("");
    });
    return () => { cancelled = true; };
  }, [filter]);

  function select(next: VolunteerFilter) {
    if (next === filter || lock.current) return;
    pending.current = null;
    setPage(undefined);
    setOperation("initial");
    setDeleted(false);
    setError("");
    setFilter(next);
  }

  async function run(action: string, work: () => Promise<void>) {
    if (lock.current || busy) return;
    lock.current = true;
    setOperation(action);
    setError("");
    setDeleted(false);
    try {
      await work();
    } catch (err) {
      setError(action === "refresh" || action === "more" ? "load" : requestError(err, lang));
    } finally {
      lock.current = false;
      setOperation("");
    }
  }

  function load(more = false) {
    return run(more ? "more" : "refresh", async () => {
      const next = await listVolunteers(filter, more ? page : undefined);
      setPage(more && page ? { ...next, volunteers: [...page.volunteers, ...next.volunteers] } : next);
    });
  }

  function open(id: string) {
    return run(id, async () => {
      const result = await getVolunteer(id);
      setProfile(result);
      setPage(current => current && ({ ...current, volunteers: current.volunteers.map(item =>
        item.id === id ? { ...item, isRead: true, status: result.status } : item) }));
    });
  }

  function changeStatus(detail: VolunteerProfile) {
    return run("status", async () => {
      const status = detail.status === "APPROVED" ? "SUBMITTED" : "APPROVED";
      await updateVolunteerStatus(detail.id, status);
      setProfile({ ...detail, status });
      setPage(current => current && ({ ...current, volunteers: current.volunteers.map(item =>
        item.id === detail.id ? { ...item, status } : item) }));
    });
  }

  function close() {
    setProfile(undefined);
    setConfirm(false);
    setError("");
  }

  function remove(id: string) {
    return run("delete", async () => {
      await deleteVolunteer(id);
      setPage(current => current && ({ ...current, volunteers: current.volunteers.filter(item => item.id !== id) }));
      close();
      setDeleted(true);
    });
  }

  const rows = page?.volunteers.filter(item => filter === "ALL" || item.status === filter) ?? [];
  const approved = profile?.status === "APPROVED";
  const hasMore = page?.cursorId && page.cursorCreatedAt;
  const profileName = profile && [profile.fName ?? profile.fname, profile.lName ?? profile.lname].filter(Boolean).join(" ");

  return <section className="workspace-panel min-h-[32rem] overflow-hidden" aria-busy={busy}>
    <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-7">
      <h2 className="text-xl font-semibold">{t("Volunteers", "Сайн дурын ажилтнууд")}</h2>
      <button className={secondaryClass} disabled={busy} onClick={() => void load()}>
        <RefreshCw size={15} aria-hidden="true" />
        <RequestLabel busy={operation === "refresh"} idle={t("Refresh", "Шинэчлэх")} pending={t("Refreshing…", "Шинэчилж байна…")} />
      </button>
    </header>
    <nav aria-label={t("Application status", "Хүсэлтийн төлөв")} className="flex flex-wrap gap-1 border-y border-[#27301d]/10 bg-[#f7f4eb]/60 px-5 py-2 sm:px-7">
      {filters.map(key => <button key={key} aria-pressed={filter === key} disabled={busy && operation !== "initial"}
        onClick={() => select(key)}
        className={"px-3 py-2 text-sm " + (filter === key ? "bg-[#27301d] text-white" : "text-[#59604d] hover:bg-[#e9e4d8]")}>
        {labels[key]}
      </button>)}
    </nav>
    {deleted && <div className="px-5 pt-3"><Notice>{t("Application deleted.", "Хүсэлтийг устгалаа.")}</Notice></div>}
    {error && !profile && <div className="p-5"><Notice error>
      {error === "load" ? t("Couldn’t load applications. Select Refresh to try again.", "Хүсэлтүүдийг ачаалж чадсангүй. Дахин шинэчилнэ үү.") : error}
    </Notice></div>}
    {!page && busy && <div className="px-5"><WorkspaceSkeleton rows={5} variant="history" /></div>}
    {page && !busy && !error && !rows.length && !hasMore && <p className="px-5 py-8 text-sm text-[#667056]" role="status">
      {t("No applications match this filter.", "Энэ төлөвтэй хүсэлт алга.")}
    </p>}
    <ul className="divide-y divide-[#27301d]/10">
      {rows.map(item => <li key={item.id} className="data-reveal">
        <button disabled={busy} onClick={() => void open(item.id)}
          className={"flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-[#eee8da]/50 focus-visible:-outline-offset-2 disabled:opacity-60 sm:px-7 " + (item.isRead ? "" : "bg-[#f5f3e9]")}>
          <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <span className={"block break-words text-sm " + (item.isRead ? "" : "font-semibold")}>{item.fullName}</span>
              <time dateTime={item.createdAt} className="mt-1 block text-xs text-[#667056]">{date(item.createdAt)}</time>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge active={item.status === "APPROVED"}>{labels[item.status]}</Badge>
              {operation === item.id ? <span className="request-shimmer text-xs">{t("Opening…", "Нээж байна…")}</span>
                : <Badge active={!item.isRead}>{item.isRead ? t("Read", "Уншсан") : t("Unread", "Уншаагүй")}</Badge>}
            </div>
          </div>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </li>)}
    </ul>
    {hasMore && <div className="border-t border-[#27301d]/10 px-5 py-3">
      <button className={secondaryClass} disabled={busy} onClick={() => void load(true)}>
        <RequestLabel busy={operation === "more"} idle={t("Load more", "Дэлгэрүүлж ачаалах")} pending={t("Loading…", "Ачаалж байна…")} />
      </button>
    </div>}

    {profile && active && <AdminDialog lang={lang} title={profileName || page?.volunteers.find(item => item.id === profile.id)?.fullName || profile.email}
      onClose={close} busy={busy} error={error} actions={<>
        {confirm ? <>
          <button className={secondaryClass} disabled={busy} onClick={() => setConfirm(false)}>{t("Cancel", "Цуцлах")}</button>
          <button className="workspace-button !bg-[#8b4a42]" disabled={busy} onClick={() => void remove(profile.id)}>
            <RequestLabel busy={operation === "delete"} idle={t("Confirm deletion", "Устгахыг батлах")} pending={t("Deleting…", "Устгаж байна…")} />
          </button>
        </> : <>
          <button className={secondaryClass} disabled={busy} onClick={() => setConfirm(true)}>{t("Delete", "Устгах")}</button>
          <button className={buttonClass} disabled={busy} onClick={() => void changeStatus(profile)}>
            <RequestLabel busy={operation === "status"} pending={t("Saving…", "Хадгалж байна…")}
              idle={approved ? t("Revert approval", "Зөвшөөрлийг цуцлах") : t("Approve", "Зөвшөөрөх")} />
          </button>
        </>}
        <button className={secondaryClass} disabled={busy} onClick={close}>{t("Close", "Хаах")}</button>
      </>}>
      <div className="flex flex-wrap items-center gap-3 text-sm text-[#667056]" aria-live="polite">
        <time dateTime={profile.createdAt}>{date(profile.createdAt)}</time>
        <Badge active={approved}>{labels[profile.status]}</Badge>
        <Badge>{t("Read", "Уншсан")}</Badge>
      </div>
      <dl className="mt-5 grid gap-5 [overflow-wrap:anywhere] text-sm sm:grid-cols-2">
        <div><dt className="mb-1 font-semibold">{t("Email", "И-мэйл")}</dt><dd>{profile.email}</dd></div>
        <div><dt className="mb-1 font-semibold">{t("Phone number", "Утасны дугаар")}</dt><dd>{profile.phone || "—"}</dd></div>
        <div className="border-t border-[#27301d]/10 pt-5 sm:col-span-2">
          <dt className="mb-2 font-semibold">{t("Volunteer interests", "Сонирхож буй ажил")}</dt>
          <dd className="whitespace-pre-wrap leading-6">{profile.desc}</dd>
        </div>
      </dl>
      {confirm && <div className="mt-5"><Notice error>{t("Permanently delete this application? This cannot be undone.", "Энэ хүсэлтийг бүрмөсөн устгах уу? Буцаах боломжгүй.")}</Notice></div>}
    </AdminDialog>}
  </section>;
}
