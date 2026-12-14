import { Link } from "react-router-dom";
import type { ImpactSection } from "../data/impactCategories";
import type { Lang } from "../data/impactContent";
import { ImpactMediaCarousel } from "./ImpactMediaCarousel";

/** One self-contained story: selectable photos, optional video, and adjacent copy. */
export function ImpactDetailRow({ section, index, titleId, lang, viewMore, onNavigate, editorial = false }: {
  editorial?: boolean;
  section: ImpactSection;
  index: number;
  titleId: string;
  lang: Lang;
  viewMore: string;
  onNavigate: () => void;
}) {
  const headingId = `${titleId}-${section.id}`;
  const images = section.images ?? [];
  const hasMedia = images.length > 0 || Boolean(section.youtubeUrl);

  return (
    <section className={`impact-detail-layout${hasMedia ? "" : " impact-detail-layout--text-only"}`} aria-labelledby={headingId}>
      {hasMedia && <ImpactMediaCarousel section={section} lang={lang} priority={index === 0} editorial={editorial} />}
      <div className="impact-detail-copy">
        {editorial && hasMedia && <p className="impact-detail-metadata">{[
          section.youtubeUrl ? (lang === "en" ? "Video" : "Бичлэг") : null,
          images.length ? (lang === "en" ? `${images.length} ${images.length === 1 ? "photograph" : "photographs"}` : `${images.length} зураг`) : null,
        ].filter(Boolean).join(" · ")}</p>}
        <h3 id={headingId}>{section.title}</h3>
        {section.body && <p className="impact-detail-body">{section.body}</p>}
        {section.href && <Link to={section.href} onClick={onNavigate}>{viewMore}</Link>}
      </div>
    </section>
  );
}
