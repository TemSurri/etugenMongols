import { useCallback, useEffect, useRef, useState } from "react";
import { Plus, RefreshCw, Search, ArrowUpRight, Pencil } from "lucide-react";
import { useLanguage } from "../../context/useLanguage";
import { WorkspaceShell, WorkspaceSkeleton } from "../../components/workspace/WorkspaceShell";
import { getAdminInitiatives, updateInitiative } from "../initiatives/api";
import type { Initiative } from "../initiatives/contracts";
import { formatDates, formatSession, initiativeTitle } from "../initiatives/format";
import InitiativeEditor from "./components/InitiativeEditor";
import InitiativeRegistrations from "./components/InitiativeRegistrations";
import { Badge, Notice } from "./components/AdminUi";
import { buttonClass, inputClass, requestError, secondaryClass, tr } from "./model/adminUi";
import { canPublish } from "./model/initiativeEditor";

export default function AdminDashboard() {
  const { lang } = useLanguage();
  const t = (en: string, mn: string) => tr(lang, en, mn);
  const [items, setItems] = useState<Initiative[]>([]);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [success, setSuccess] = useState("");
  const [editing, setEditing] = useState<Initiative | "new" | null>(null);
  const [registrations, setRegistrations] = useState<Initiative | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [type, setType] = useState("ALL");
  const [changing, setChanging] = useState<string | null>(null);
  const actionLock = useRef(false);
  const sequence = useRef(0);
  const pending = useRef<ReturnType<typeof getAdminInitiatives> | null>(null);
  const load = useCallback(async () => {
    const request = ++sequence.current;
    setLoading(true); setError(null);
    const promise = pending.current ?? getAdminInitiatives();
    pending.current = promise;
    try {
      const events = await promise;
      if (request === sequence.current) {
        setItems(current => [...events, ...current.filter(i => i.type === "PROGRAM" && !events.some(e => e.id === i.id))]);
        setLoaded(true);
      }
    } catch (err) { if (request === sequence.current) setError(err); }
    finally {
      if (pending.current === promise) pending.current = null;
      if (request === sequence.current) setLoading(false);
    }
  }, []);
  const invalidateRequests = useCallback(() => { sequence.current++; }, []);
  useEffect(() => { void load(); return invalidateRequests; }, [load, invalidateRequests]);
  function saved(item: Initiative) {
    sequence.current++;
    pending.current = null;
    setItems(current => [item, ...current.filter(i => i.id !== item.id)]);
    setEditing(null); setError(null); setLoaded(true);
    setSuccess(t("Initiative saved.", "Санаачилга хадгалагдлаа."));
    void load();
  }
  async function toggle(item: Initiative) {
    if (actionLock.current) return;
    setError(null); setSuccess("");
    if (!item.published && !canPublish(item)) {
      setError(t("Before publishing, add both titles and descriptions, a location, dates, and valid session times.", "Нийтлэхээс өмнө хоёр хэлний гарчиг, тайлбар, байршил, өдөр, цагийг оруулна уу."));
      return;
    }
    actionLock.current = true; setChanging(item.id);
    try { saved(await updateInitiative(item.id, [{ category: "PUBLISHED", booleanVal: !item.published }])); }
    catch (err) { setError(err); }
    finally { actionLock.current = false; setChanging(null); }
  }
  const visible = items.filter(item =>
    (filter === "ALL" || item.published === (filter === "PUBLISHED")) &&
    (type === "ALL" || item.type === type) &&
    `${item.titleEn ?? ""} ${item.titleMn ?? ""} ${item.slug}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
  );
  return <WorkspaceShell wide title={t("Administration", "Удирдлага")} description={t("Manage initiatives and registrations.", "Санаачилга болон бүртгэлийн удирдлага.")} actions={
    <button className="workspace-button-secondary" disabled={!!changing} onClick={() => { setEditing("new"); setSuccess(""); }}>
      <Plus size={16} aria-hidden="true" />
      {t("Create initiative", "Санаачилга үүсгэх")}
    </button>
  }>

    <div className="space-y-4">

      {error != null && <Notice error>
        {typeof error === "string" ? error : requestError(error, lang)}
      </Notice>}

      {success && <Notice>
        {success}
      </Notice>}

      <section className="workspace-panel overflow-hidden" aria-busy={loading}>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#27301d]/10 px-5 py-5 sm:px-7">

          <div>
            <h2 className="text-xl font-semibold">
              {t("Initiatives", "Санаачилгууд")}
            </h2>
            <p className="mt-1 min-h-5 text-xs text-[#667056]">
              {loaded ? `${items.length} ${t("loaded", "ачаалсан")} · ${items.filter(i => i.published).length} ${t("published", "нийтэлсэн")} · ${items.filter(i => !i.published).length} ${t("drafts", "ноорог")}` : t("Loading your workspace…", "Ажлын хэсгийг ачаалж байна…")}
            </p>
          </div>

          <button className={secondaryClass} disabled={loading || !!changing} onClick={() => void load()}>
            <RefreshCw size={15} aria-hidden="true" className={loading ? "motion-safe:animate-spin" : ""} />
            {t("Refresh", "Шинэчлэх")}
          </button>

        </div>

        <div className="grid gap-3 bg-[#f7f4eb]/60 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:px-7">

          <label className="relative block">
            <span className="sr-only">
              {t("Search initiatives", "Санаачилга хайх")}
            </span>
            <Search size={16} className="pointer-events-none absolute left-3 top-3 text-[#667056]" />
            <input type="search" className={`${inputClass} !pl-10`} placeholder={t("Search by title or slug", "Гарчиг эсвэл хаягаар хайх")} value={query} onChange={e => setQuery(e.target.value)} />
          </label>

          <select className={inputClass} aria-label={t("Type", "Төрөл")} value={type} onChange={e => setType(e.target.value)}>
            <option value="ALL">
              {t("All types", "Бүх төрөл")}
            </option>
            <option value="EVENT">
              {t("Events", "Арга хэмжээнүүд")}
            </option>
            <option value="PROGRAM">
              {t("Programs", "Хөтөлбөрүүд")}
            </option>
          </select>

          <select className={inputClass} aria-label={t("Publication status", "Нийтлэлийн төлөв")} value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="ALL">
              {t("All statuses", "Бүх төлөв")}
            </option>
            <option value="PUBLISHED">
              {t("Published", "Нийтэлсэн")}
            </option>
            <option value="DRAFT">
              {t("Drafts", "Ноорог")}
            </option>
          </select>

        </div>

        {!loaded && loading ? <WorkspaceSkeleton /> : <div className="divide-y divide-[#27301d]/10">

          {!visible.length && !error && <div className="px-6 py-16 text-center">
            <p className="font-medium">
              {items.length ? t("No matching initiatives", "Тохирох санаачилга алга") : t("Your next initiative starts here", "Шинэ санаачилгаа эндээс эхлүүлээрэй")}
            </p>
            <p className="mt-2 text-sm text-[#667056]">
              {items.length ? t("Try another search or change the filters.", "Хайлтаа өөрчлөх эсвэл шүүлтүүрийг шинэчилнэ үү.") : t("Create an event or program, then add its details.", "Арга хэмжээ эсвэл хөтөлбөр үүсгээд мэдээллийг нэмнэ үү.")}
            </p>
          </div>}

          {visible.map(item => <article key={item.id} className="px-5 py-5 transition-colors hover:bg-[#f8f5ec]/70 sm:px-7">

            <div className="flex items-start gap-4">

              {item.coverImage && <img src={item.coverImage} alt="" className="hidden h-16 w-20 shrink-0 rounded-lg object-cover sm:block" loading="lazy" />}

              <div className="min-w-0 flex-1">

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9a7b26]">
                    {item.type === "EVENT" ? t("Event", "Арга хэмжээ") : t("Program", "Хөтөлбөр")}
                  </span>
                  <Badge active={item.published}>
                    {item.published ? t("Published", "Нийтэлсэн") : t("Draft", "Ноорог")}
                  </Badge>
                </div>

                <h3 className="mt-1.5 break-words text-lg font-semibold leading-snug">
                  {initiativeTitle(item, lang)}
                </h3>

                <p className="mt-2 text-sm text-[#667056]">
                  {formatDates(item.dates, lang) || t("Dates not set", "Өдөр тохируулаагүй")}
                </p>

                <p className="mt-1 text-xs text-[#667056]">
                  {[formatSession(item.startTime, item.endTime, lang), item.location].filter(Boolean).join(" · ")}
                </p>

              </div>

              <button className={secondaryClass} disabled={loading || !!changing} onClick={() => setEditing(item)}>
                <Pencil size={14} aria-hidden="true" />
                <span className="hidden sm:inline">
                  {t("Edit", "Засах")}
                </span>
                <span className="sr-only sm:hidden">{t("Edit", "Засах")} {initiativeTitle(item, lang)}</span>
              </button>

            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

              <p className="text-xs text-[#667056]">
                <span className={item.registerable ? "text-[#3b5128]" : ""}>
                  {item.registerable ? t("Registration enabled", "Бүртгэл нээлттэй") : t("Registration closed", "Бүртгэл хаалттай")}
                </span>
                {item.availableSpots !== null && ` · ${item.availableSpots} ${t("spots", "суудал")}`}
                {item.registrationCost !== null && ` · ${new Intl.NumberFormat(lang === "mn" ? "mn-MN" : "en-CA", { style: "currency", currency: "CAD" }).format(item.registrationCost / 100)}`}
              </p>

              <div className="flex flex-wrap gap-2">
                <button className={secondaryClass} disabled={loading || !!changing} onClick={() => void toggle(item)}>
                  {changing === item.id ? t("Saving…", "Хадгалж байна…") : item.published ? t("Unpublish", "Нийтлэлээс буулгах") : t("Publish", "Нийтлэх")}
                </button>
                <button className={buttonClass} onClick={() => setRegistrations(item)}>
                  {t("Registrations", "Бүртгэлүүд")}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>

            </div>

          </article>)}

        </div>}

        <p className="border-t border-[#27301d]/10 bg-[#f7f4eb]/60 px-5 py-4 text-xs leading-5 text-[#667056] sm:px-7">
          {t("New programs can be managed while this dashboard is open. They are saved, but retrieving them after a reload is not available yet.", "Шинэ хөтөлбөрүүдийг энэ хэсэг нээлттэй үед удирдана. Хадгалагдсан ч дахин ачаалсны дараа татах боломж хараахан нээгдээгүй.")}
        </p>

      </section>

    </div>

    {editing && <InitiativeEditor key={editing === "new" ? "new" : editing.id} item={editing === "new" ? undefined : editing} lang={lang} onClose={() => setEditing(null)} onSaved={saved} />}

    {registrations && <InitiativeRegistrations key={registrations.id} item={registrations} lang={lang} onClose={() => setRegistrations(null)} />}

  </WorkspaceShell>;
}
