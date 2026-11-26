import { RefreshCw, ArrowLeft, ArrowRight, History } from "lucide-react";
import { HistoryItem } from "./HistoryItem";
import { useActivityHistory } from "../hooks/useActivityHistory";
import { WorkspaceSkeleton } from "../../../components/workspace/WorkspaceShell";
import type { accountCopy } from "../content/accountCopy";

type HistoryCopy = (typeof accountCopy)["en" | "mn"]["history"];
export function HistorySection({ copy }: { copy: HistoryCopy }) {
  const { history, currentPageIndex, category, setCategory, loading, error, nextPage, previousPage, retry, refresh } = useActivityHistory();
  const hasNext = history?.nextCursorTime != null && history?.nextCursorId != null;
  return <section className="workspace-panel overflow-hidden" aria-busy={loading}>


    <div className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-7 sm:pt-6">
      <h2 className="text-lg font-semibold">
        {copy.title}
      </h2>
      <button type="button" className="workspace-button-secondary" disabled={loading} onClick={refresh}>
        <RefreshCw size={14} aria-hidden="true" className={loading ? "motion-safe:animate-spin" : ""} />
        {copy.refresh}
      </button>
    </div>

    <div className="mt-4 flex gap-1 border-b border-[#27301d]/10 px-5 sm:px-7" role="group" aria-label={copy.title}>


      {(["account", "participation"] as const).map(kind => <button key={kind} type="button" aria-pressed={category === kind} onClick={() => setCategory(kind)} className={`border-b-2 px-3 py-3 text-sm font-medium transition-colors ${category === kind ? "border-[#9a7b26] text-[#27301d]" : "border-transparent text-[#667056] hover:text-[#27301d]"}`}>
        {copy[kind]}
      </button>)}

    </div>

    <div className="min-h-[22rem] px-5 pb-5 sm:px-7">


      <p role="status" className="h-7 pt-2 text-xs text-[#667056]">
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

      {!history && !error && <WorkspaceSkeleton rows={3} />}

      {history?.activities.length === 0 && !loading && !error && <div className="flex min-h-64 flex-col items-center justify-center text-center">
        <History size={26} aria-hidden="true" className="mb-4 text-[#9a7b26]" />
        <p className="font-medium">
          {copy.emptyTitle}
        </p>
        <p className="mt-2 max-w-sm text-sm leading-6 text-[#667056]">
          {copy.emptyBody}
        </p>
      </div>}

      {history && <><div className="divide-y divide-[#27301d]/10">
        {history.activities.map(item => <HistoryItem key={item.id} item={item} />)}
      </div>
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#27301d]/10 pt-4">
          <button className="workspace-button-secondary" disabled={currentPageIndex === 0 || loading} onClick={previousPage}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>
              {copy.previous}
            </span>
          </button>
          <span className="text-xs text-[#667056]">{copy.page} {currentPageIndex + 1}</span>
          <button className="workspace-button-secondary" disabled={!hasNext || loading} onClick={nextPage}>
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
