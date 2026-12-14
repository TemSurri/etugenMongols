import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** The donation checkout's overlay spacing and palette, with native modal focus handling. */
export default function RegistrationOverlay({ children, label, compact = false }: { children: ReactNode; label: string; compact?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, []);
  return createPortal(<dialog ref={ref} aria-label={label} onCancel={event => event.preventDefault()} className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto border-0 bg-transparent p-0 text-[#303824] backdrop:bg-black/50 backdrop:backdrop-blur-[2px]">
    <div className={compact ? "flex min-h-full items-center justify-center px-5 py-8" : "flex min-h-full items-start justify-center px-4 pb-8 pt-24 sm:px-6 sm:pb-12 sm:pt-28"}>
      <div className={compact ? "w-full max-w-md bg-[#fffaf0] shadow-2xl" : "w-full max-w-[620px] bg-white shadow-2xl"}>{children}</div>
    </div>
  </dialog>, document.body);
}
