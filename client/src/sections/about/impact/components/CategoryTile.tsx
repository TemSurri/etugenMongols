import type { ImpactCategory } from "../data/impactCategories";
import { GalleryPhoto } from "./ImpactMedia";

export function CategoryTile({ category, priority, seeMore, onOpen, imageIndex }: {
  category: ImpactCategory; priority: boolean; seeMore: string; onOpen: (trigger: HTMLButtonElement) => void;
  imageIndex?: number;
}) {
  const cover = category.cover.images[imageIndex ?? category.cover.coverIndex ?? 0];
  return (
    <article className="impact-tile">
      <button type="button" className="impact-tile-button" onClick={(event) => onOpen(event.currentTarget)}
        aria-label={`${seeMore}: ${category.title}`} aria-haspopup="dialog">
        {category.id === "dance-music" ? <div className="impact-tile-pair" aria-hidden="true">
          <GalleryPhoto src={category.cover.images[1]} alt="" priority={priority} position="center 20%" />
          <GalleryPhoto src={category.cover.images[0]} alt="" priority={priority} position="center 15%" />
        </div> : cover ? <GalleryPhoto src={cover} alt="" priority={priority} position={category.cover.imagePosition} /> :
          <span className="impact-tile-placeholder" aria-hidden="true" />}
        <span className="impact-tile-shade" aria-hidden="true" />
        <span className="impact-tile-content">
          <h3 className="impact-tile-title">{category.title}</h3>
          <span className="impact-tile-reveal"><span className="impact-tile-description">{category.description}</span></span>
          <span className="impact-tile-more">{seeMore}</span>
        </span>
      </button>
    </article>
  );
}

