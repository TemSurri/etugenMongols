import { useEffect, useId, type ReactNode, type Ref } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { useDialogFocus } from "../useDialogFocus";
import type { Lang } from "../../context/language";

export type WorkspaceDialogProps = {
  title: string; children: ReactNode; onClose: () => void; busy?: boolean; lang: Lang;
  square?: boolean; actions?: ReactNode; error?: string | null; errorRef?: Ref<HTMLDivElement>; notice?: ReactNode;
};

export function WorkspaceDialog({ title, children, onClose, busy, lang, actions, error, errorRef, notice, square = false }: WorkspaceDialogProps) {
  const ref = useDialogFocus(true);
  const titleId = useId();
  const errorId = useId();
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, []);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape" && !busy) { event.preventDefault(); onClose(); } };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [busy, onClose]);
  const duration = reducedMotion ? 0 : 0.16;
  return createPortal(<motion.div initial={{ opacity: reducedMotion ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration }}
    className="workspace-modal fixed inset-0 z-[100] flex items-center justify-center bg-[#182010]/70 p-3 backdrop-blur-sm sm:p-6">
    <motion.div initial={{ y: reducedMotion ? 0 : 6 }} animate={{ y: 0 }} exit={{ y: reducedMotion ? 0 : 4 }} transition={{ duration }}
      style={square ? { borderRadius: 0 } : undefined} ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1}
      className="workspace-panel flex max-h-[min(88dvh,calc(100dvh-1.5rem))] min-h-0 w-full max-w-4xl flex-col overflow-hidden bg-[#fffdf8] text-[#27301d] shadow-2xl">
      <header className="shrink-0 border-b border-[#303824]/15 bg-[#fffdf8] px-5 py-4 sm:px-7">
        <h2 id={titleId} className="break-words text-lg font-semibold">{title}</h2>
      </header>
      <div data-modal-scroll className="modal-scroll min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-7">{children}</div>
      <footer className="shrink-0 border-t border-[#303824]/15 bg-[#fffdf8] px-5 py-4 sm:px-7">
        {error && <div id={errorId} ref={errorRef} tabIndex={-1} role="alert" className="modal-scroll mb-3 max-h-[22dvh] overflow-y-auto overscroll-contain border border-[#b85b44]/30 bg-[#fff4ee] px-4 py-3 text-sm leading-6 text-[#8b4a42]">{error}</div>}
        {notice && <div role="status" className="mb-3 text-sm leading-6 text-[#667056]">{notice}</div>}
        <div className="flex flex-wrap items-center justify-end gap-2">
          {actions ?? <button type="button" className="workspace-button-secondary" disabled={busy} onClick={onClose}>{lang === "mn" ? "Хаах" : "Close"}</button>}
        </div>
      </footer>
    </motion.div>
  </motion.div>, document.body);
}
