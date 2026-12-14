import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import type { ImpactCategory } from "../data/impactCategories";
import type { ImpactContent, Lang } from "../data/impactContent";
import { ImpactDetailRow } from "./ImpactDetailRow";

export function CategoryDialog({ category, copy, lang, trigger, onClose }: {
  category: ImpactCategory; copy: ImpactContent; lang: Lang; trigger: HTMLButtonElement | null; onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const editorial = category.id === "dance-music" || category.id === "stories-heritage";
  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);
  const handleClose = () => {
    onClose();
    requestAnimationFrame(() => {
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    });
  };
  return createPortal(
    <dialog ref={dialogRef} className={`impact-detail${editorial ? " impact-detail--editorial" : ""}`} aria-labelledby={titleId} lang={lang}
      onClose={handleClose} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <button type="button" className="impact-detail-close" onClick={() => dialogRef.current?.close()}
        aria-label={copy.closeDetails}>
        <X size={20} aria-hidden="true" />
      </button>
      <header className="impact-detail-header">
        <h2 id={titleId}>{category.title}</h2>
        {editorial && <p className="impact-detail-intro">{category.introduction ?? category.description}</p>}
      </header>
      <div className="impact-detail-sections">
        {category.exhibits.map((exhibit, index) => <ImpactDetailRow key={exhibit.id} section={exhibit} index={index} titleId={titleId} lang={lang} editorial={editorial} viewMore={copy.viewMore} onNavigate={() => dialogRef.current?.close()} />)}
        {category.impact && <aside className="impact-detail-outcome">
          <h3>{lang === "en" ? "The impact" : "Үр нөлөө"}</h3>
          <p>{category.impact}</p>
        </aside>}
      </div>
      {(editorial || category.id !== "dance-music") && <footer className="impact-detail-gallery">
        <p>{copy.galleryPrompt}</p>
        <Link to="/gallery" onClick={() => dialogRef.current?.close()}>{copy.galleryLink} <span aria-hidden="true">↗</span></Link>
      </footer>}
    </dialog>, document.body,
  );
}
