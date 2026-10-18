import { useState } from "react";
import { Link } from "react-router-dom";
import type { ImpactSection } from "../data/impactCategories";
import type { Lang } from "../data/impactContent";
import { GalleryPhoto, ImpactVideo } from "./ImpactMedia";

/** One self-contained story: selectable photos, optional video, and adjacent copy. */
export function ImpactDetailRow({ section, index, titleId, lang, viewMore, onNavigate }: {
  section: ImpactSection;
  index: number;
  titleId: string;
  lang: Lang;
  viewMore: string;
  onNavigate: () => void;
}) {
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const headingId = `${titleId}-${section.id}`;
  const images = section.images ?? [];
  const photo = images[selectedPhoto];
  const hasMedia = images.length > 0 || Boolean(section.youtubeUrl);

  return (
    <section className={`impact-detail-layout${hasMedia ? "" : " impact-detail-layout--text-only"}`} aria-labelledby={headingId}>
      {hasMedia && <div className="impact-detail-media">
        {photo && <div className="impact-detail-featured">
          <GalleryPhoto src={photo} alt={`${section.title} — ${selectedPhoto + 1}`} priority={index === 0} />
        </div>}
        {images.length > 1 && <div className="impact-detail-thumbnails" role="group"
          aria-label={lang === "en" ? `${section.title} photos` : `${section.title} зургууд`}>
          {images.map((src, photoIndex) => <button key={`${src}-${photoIndex}`} type="button"
            aria-label={lang === "en" ? `View photo ${photoIndex + 1}` : `${photoIndex + 1}-р зургийг үзэх`}
            aria-pressed={photoIndex === selectedPhoto} onClick={() => setSelectedPhoto(photoIndex)}>
            <GalleryPhoto src={src} alt="" />
          </button>)}
        </div>}
        {section.youtubeUrl && <ImpactVideo youtubeUrl={section.youtubeUrl} title={section.title} />}
      </div>}
      <div className="impact-detail-copy">
        <h3 id={headingId}>{section.title}</h3>
        <p className="impact-detail-body">{section.body}</p>
        {section.href && <Link to={section.href} onClick={onNavigate}>{viewMore}</Link>}
      </div>
    </section>
  );
}
