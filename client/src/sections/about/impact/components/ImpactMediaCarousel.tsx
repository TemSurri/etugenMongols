import { useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ImpactSection } from "../data/impactCategories";
import type { Lang } from "../data/impactContent";
import { GalleryPhoto, ImpactVideo } from "./ImpactMedia";

/** Native swipe scrolling; videos load only on play and stop when left behind. */
export function ImpactMediaCarousel({ section, lang, priority, editorial = false }: {
  section: ImpactSection; lang: Lang; priority: boolean; editorial?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const [selected, setSelected] = useState(0);
  const slides = [
    ...(section.youtubeUrl ? [{ kind: "video" as const, src: section.youtubeUrl }] : []),
    ...(section.images ?? []).map((src) => ({ kind: "image" as const, src })),
  ];
  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    // Immediate navigation avoids a moving, resampled image; swipes stay native.
    track.scrollTo({ left: index * track.clientWidth, behavior: "instant" });
    setSelected(index);
  };
  const label = (index: number) => lang === "en"
    ? `${slides[index].kind === "video" ? "Video" : "Photo"} ${index + 1} of ${slides.length}`
    : `${slides[index].kind === "video" ? "Бичлэг" : "Зураг"} ${index + 1} / ${slides.length}`;

  return (
    <div className="impact-detail-media" role="region" aria-roledescription={lang === "en" ? "carousel" : "медиа цомог"}
      aria-label={lang === "en" ? `${section.title} media` : `${section.title} зураг, бичлэг`}>
      <div ref={trackRef} id={trackId} className="impact-media-track" tabIndex={slides.length > 1 ? 0 : undefined}
        aria-label={lang === "en" ? "Swipe or use arrow keys to browse media" : "Зураг, бичлэгийг шударч эсвэл сумтай товчоор үзэх"}
        onScroll={(event) => {
          const track = event.currentTarget;
          if (track.clientWidth) setSelected(Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth))));
        }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(Math.max(0, Math.min(slides.length - 1, selected + (event.key === "ArrowRight" ? 1 : -1))));
          }
        }}>
        {slides.map((slide, index) => (
          <div className="impact-media-slide" key={`${slide.kind}-${slide.src}-${index}`} inert={index !== selected}
            role="group" aria-roledescription={lang === "en" ? "slide" : "медиа"} aria-label={label(index)}>
            {slide.kind === "video"
              ? <ImpactVideo key={index === selected ? "active" : "inactive"} youtubeUrl={slide.src} title={section.title} editorial={editorial} lang={lang} />
              : <GalleryPhoto src={slide.src} alt={`${section.title} — ${label(index)}`} priority={priority && index === 0} />}
          </div>
        ))}
      </div>
      {slides.length > 1 && <div className="impact-media-controls">
        <button type="button" aria-controls={trackId} disabled={selected === 0} onClick={() => goTo(selected - 1)}
          aria-label={lang === "en" ? "Previous photo or video" : "Өмнөх зураг, бичлэг"}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <span aria-live="polite" aria-atomic="true">{label(selected)}</span>
        <button type="button" aria-controls={trackId} disabled={selected === slides.length - 1} onClick={() => goTo(selected + 1)}
          aria-label={lang === "en" ? "Next photo or video" : "Дараах зураг, бичлэг"}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>}
    </div>
  );
}
