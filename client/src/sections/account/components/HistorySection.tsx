import { RefreshCw, ArrowLeft, ArrowRight, History } from "lucide-react";
import { HistoryItem } from "./HistoryItem";
import { useActivityHistory } from "../hooks/useActivityHistory";
import { WorkspaceSkeleton } from "../../../components/workspace/WorkspaceShell";
import type { accountCopy } from "../content/accountCopy";
import { useId, useState } from "react";
import { useLanguage } from "../../../context/useLanguage";
import { activityType } from "../model/activityLabels";

type HistoryCopy = (typeof accountCopy)["en" | "mn"]["history"];
export function HistorySection({ copy }: { copy: HistoryCopy }) {
  const { history, currentPageIndex, category, setCategory, loading, error, nextPage, previousPage, retry, refresh } = useActivityHistory();
  const hasNext = history?.nextCursorTime != null && history?.nextCursorId != null;
  const { lang } = useLanguage();
  const accordionName = useId();
  const [type, setType] = useState("");
  const types = [...new Set(history?.activities.map(item => item.type) ?? [])];
  const selectedType = types.includes(type) ? type : "";
  const filtered = history?.activities.filter(item => !selectedType || item.type === selectedType) ?? [];
  return <section className="workspace-panel overflow-hidden" aria-busy={loading}>


    <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-7 sm:pt-6">
      <h2 className="text-lg font-semibold">
        {copy.title}
      </h2>
      <button type="button" className="workspace-button-secondary" disabled={loading} onClick={refresh}>
        <RefreshCw size={14} aria-hidden="true" className={loading ? "motion-safe:animate-spin" : ""} />
        {copy.refresh}
      </button>
    </div>

    <div className="mt-4 flex flex-wrap gap-1 border-b border-[#27301d]/10 px-5 sm:px-7" role="group" aria-label={copy.title}>


      {(["account", "participation"] as const).map(kind => <button key={kind} type="button" aria-pressed={category === kind} onClick={() => { setCategory(kind); setType(""); }} className={`border-b-2 px-3 py-3 text-sm font-medium transition-colors ${category === kind ? "border-[#9a7b26] text-[#27301d]" : "border-transparent text-[#667056] hover:text-[#27301d]"}`}>
        {copy[kind]}
      </button>)}

    </div>

    <div className="min-h-[22rem] px-5 pb-5 sm:px-7">
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="min-w-0 text-xs font-medium text-[#667056]">
          {lang === "mn" ? "Үйлдлийн төрөл" : "Activity type"}
          <select value={selectedType} onChange={event => setType(event.target.value)} disabled={!types.length} className="mt-2 block w-full border border-[#27301d]/20 bg-white py-2 text-sm text-[#27301d] sm:w-60">
            <option value="">{lang === "mn" ? "Бүх төрөл" : "All types"}</option>
            {types.map(value => <option key={value} value={value}>{activityType(value, lang)}</option>)}
          </select>
        </label>
        <p className="pb-2 text-xs text-[#667056]">{lang === "mn" ? "Зөвхөн одоогийн хуудсыг шүүнэ." : "Filters the current page."}</p>
      </div>

      <p role="status" className="request-shimmer min-h-7 pt-2 text-xs text-[#667056]">
        {loading && history ? copy.loading : ""}
      </p>

      {error && <div role="alert" className="mb-3 rounded-lg border border-[#8b4a42]/20 bg-[#fff4ee] p-4 text-sm text-[#8b4a42]">
        <p>
          {copy.error}
        </p>
        <button type="button" onClick={retry} disabled={loading} className="mt-2 font-medium underline">
          {copy.retry}
        </button>
      </div>}

      {!history && !error && <WorkspaceSkeleton variant="history" rows={3} />}

      {history?.activities.length === 0 && !loading && !error && <div className="flex min-h-64 flex-col items-center justify-center text-center">
        <History size={26} aria-hidden="true" className="mb-4 text-[#9a7b26]" />
        <p className="font-medium">
          {copy.emptyTitle}
        </p>
        <p className="mt-2 max-w-sm text-sm leading-6 text-[#667056]">
          {copy.emptyBody}
        </p>
      </div>}

      {history && <><div key={`${category}-${currentPageIndex}-${selectedType}`} className="data-reveal divide-y divide-[#27301d]/10">
        {filtered.map(item => <HistoryItem key={item.id} item={item} accordionName={accordionName} />)}
      </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#27301d]/10 pt-4">
          <button className="workspace-button-secondary" disabled={currentPageIndex === 0 || loading} onClick={() => { setType(""); previousPage(); }}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>
              {copy.previous}
            </span>
          </button>
          <span className="text-xs text-[#667056]">{copy.page} {currentPageIndex + 1}</span>
          <button className="workspace-button-secondary" disabled={!hasNext || loading} onClick={() => { setType(""); nextPage(); }}>
            <span>
              {copy.next}
            </span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
        <p className="mt-3 h-4 text-center text-xs text-[#667056]">
          {!hasNext && !loading ? copy.end : ""}
        </p>
      </>}

    </div>

  </section>;
}
