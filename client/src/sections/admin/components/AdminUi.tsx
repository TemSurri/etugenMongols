import { useEffect, useId, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { secondaryClass, tr } from "../model/adminUi";
import { useDialogFocus } from "../../../components/useDialogFocus";
import type { Lang } from "../../../context/language";

export function Notice({ children, error = false }: { children: ReactNode; error?: boolean }) {
  return <p role={error ? "alert" : "status"} className={`rounded-lg border px-4 py-3 text-sm leading-6 ${error ? "border-red-200 bg-red-50 text-[#8b4a42]" : "border-[#9a7b26]/20 bg-[#f6efdf] text-[#4e593c]"}`}>
    {children}
  </p>;
}
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block min-w-0">
    <span className="mb-1.5 block text-xs font-semibold text-[#59604d]">
      {label}
    </span>
    {children}
  </label>;
}
export function Badge({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${active ? "bg-[#e7eddc] text-[#3b5128]" : "bg-[#eee8da] text-[#6b604a]"}`}>
    {children}
  </span>;
}
export function AdminDialog({ title, children, onClose, busy, lang, actions }: { title: string; children: ReactNode; onClose: () => void; busy?: boolean; lang: Lang; actions?: ReactNode }) {
  const ref = useDialogFocus(true);
  const titleId = useId();
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape" && !busy) onClose(); };
    window.addEventListener("keydown", escape);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", escape); };
  }, [busy, onClose]);
  return createPortal(<div className="workspace-reveal fixed inset-0 z-[100] flex items-center justify-center bg-[#182010]/70 px-3 pb-3 pt-[calc(5rem+0.75rem)] backdrop-blur-sm sm:px-6 sm:pb-6 sm:pt-[calc(6rem+1.5rem)]">

    <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} className="workspace-panel flex max-h-full min-h-0 w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#fffdf8] text-[#27301d] shadow-2xl">

      <div className="relative z-10 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#303824]/10 bg-[#fffdf8] px-5 py-4 sm:px-7">
        <h2 id={titleId} className="min-w-0 break-words text-lg font-semibold">
          {title}
        </h2>
        {actions ?? <button type="button" className={secondaryClass} disabled={busy} onClick={onClose}>
          {tr(lang, "Close", "Хаах")}
        </button>}
      </div>

      <div className="min-h-0 overflow-y-auto overscroll-contain p-5 [scrollbar-gutter:stable] sm:p-7">
        {children}
      </div>

    </div>

  </div>, document.body);
}
