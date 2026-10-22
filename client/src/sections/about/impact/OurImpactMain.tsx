import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { GalleryPhoto } from "./components/ImpactMedia";
import { CategoryTile } from "./components/CategoryTile";
import { CategoryDialog } from "./components/CategoryDialog";
import { getImpactCategories, type ImpactCategory } from "./data/impactCategories";
import { impactContent, type Lang } from "./data/impactContent";
import { aboutMedia } from "../shared/media/aboutMedia";
import "./styles/impactGallery.css";

export default function OurImpactMain({ lang }: { lang: Lang }) {
  const copy = impactContent[lang];
  const categories = getImpactCategories(lang);
  const [activeSelection, setActiveSelection] = useState<{ id: string; trigger: HTMLButtonElement } | null>(null);
  const active = categories.find((category) => category.id === activeSelection?.id);
  const reducedMotion = useReducedMotion();
  const heritageRef = useRef<HTMLElement>(null);
  const [ornamentSettled, setOrnamentSettled] = useState(false);
  const { scrollY } = useScroll();
  const scrollStart = useRef<number | null>(null);
  useEffect(() => {
    scrollStart.current = scrollY.get();
  }, [scrollY]);
  // A small scroll dismisses the cue for the rest of this page visit.
  useMotionValueEvent(scrollY, "change", (position) => {
    if (scrollStart.current !== null && Math.abs(position - scrollStart.current) >= 32) {
      setOrnamentSettled(true);
    }
  });
  const reveal = { initial: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.1 }, transition: { duration: reducedMotion ? 0 : 0.6 } };
  const open = (category: ImpactCategory, trigger: HTMLButtonElement) => setActiveSelection({ id: category.id, trigger });
  return (
    <main className="impact-gallery" lang={lang}>
      <section className="impact-exhibition" aria-label={copy.title}>
        <div className="impact-hero">
          <div className="impact-hero-background" aria-hidden="true"><GalleryPhoto src={aboutMedia.impactHero.src} alt="" priority /></div>
          <motion.div className="impact-hero-intro" {...reveal}><h1>{copy.title}</h1><p>{copy.intro}</p></motion.div>
        </div>
      </section>
      <div className="impact-chapters">
        <section ref={heritageRef} className={`impact-chapter impact-chapter--heritage${!ornamentSettled && !reducedMotion ? " impact-chapter--inviting" : ""}`} aria-labelledby="impact-heritage-title">
          <div className="impact-chapter-photos">
            <motion.span className="impact-scroll-cue" aria-hidden="true"
              initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.6 }} />
            {categories.slice(0, 2).map((category) => <CategoryTile key={category.id} category={category} priority={false} seeMore={copy.viewMore} onOpen={(trigger) => open(category, trigger)} />)}
          </div>
          <motion.div className="impact-chapter-copy" {...reveal}><h2 id="impact-heritage-title">{copy.heritageTitle}</h2><p>{copy.heritageBody}</p></motion.div>
        </section>
        <motion.section className="impact-chapter impact-chapter--reverse" {...reveal} aria-labelledby="impact-future-title">
          <div className="impact-chapter-copy"><h2 id="impact-future-title">{copy.futureTitle}</h2><p>{copy.futureBody}</p></div>
          <div className="impact-chapter-photos">{categories.slice(2).map((category) => <CategoryTile key={category.id} category={category} priority={false} seeMore={copy.viewMore} onOpen={(trigger) => open(category, trigger)} />)}</div>
        </motion.section>
      </div>
      {active && <CategoryDialog key={active.id} category={active} copy={copy} lang={lang}
        trigger={activeSelection?.trigger ?? null}
        onClose={() => setActiveSelection(null)} />}
    </main>
  );
}

