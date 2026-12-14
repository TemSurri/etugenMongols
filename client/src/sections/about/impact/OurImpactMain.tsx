import { motion } from "framer-motion";
import { useAboutReveal } from "../shared/animations";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { ImpactVideo } from "./components/ImpactMedia";
import { GalleryImage, Passage, PhotoWindow } from "./components/ImpactEditorialCategory";
import { getImpactCategories } from "./data/impactCategories";
import { essayContent, impactContent, type Lang } from "./data/impactContent";
import "./styles/impactGallery.css";
import "./styles/impactEditorial.css";

function ScrollCue({ label }: { label: string }) {
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    function dismiss() {
      if (window.scrollY <= 0) return;
      setDismissed(true);
      window.removeEventListener("scroll", dismiss);
    }
    window.addEventListener("scroll", dismiss, { passive: true });
    dismiss();
    return () => window.removeEventListener("scroll", dismiss);
  }, []);

  return <button type="button" className="essay-cue" aria-label={label} disabled={dismissed}
    onClick={() => {
      const intro = document.getElementById("impact-intro");
      intro?.focus({ preventScroll: true });
      intro?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }}>
    <ChevronDown aria-hidden="true" size={38} strokeWidth={1.6} />
  </button>;
}

export default function OurImpactMain({ lang }: { lang: Lang }) {
  const copy = impactContent[lang];
  const essay = essayContent[lang];
  const categories = getImpactCategories(lang);
  const byId = Object.fromEntries(categories.map(category => [category.id, category]));
  const dance = byId["dance-music"];
  const heritage = byId["stories-heritage"];
  const games = byId["practice-tradition"];
  const stories = Object.fromEntries(categories.flatMap(category =>
    category.exhibits.map(story => [story.id, story] as const)
  ));

  const reveal = useAboutReveal();

  return <main className="impact-essay" lang={lang}>
    <PhotoWindow name="deel" lang={lang}>
      <motion.h1 {...reveal}>{copy.title}</motion.h1>
      <ScrollCue label={essay.scroll} />
    </PhotoWindow>
    <div id="impact-intro" className="essay-intro" tabIndex={-1}>
      <motion.p {...reveal} className="essay-lead">{essay.intro}</motion.p>
    </div>

    <section aria-labelledby="impact-dance">
      <PhotoWindow name="stage" lang={lang}>
        <motion.h2 {...reveal} id="impact-dance">{essay.dance}</motion.h2>
      </PhotoWindow>
      <div className="essay-wrap essay-chapter">
        <motion.p {...reveal} className="essay-overview">{essay.danceIntro}</motion.p>
        <div className="essay-performers">
          <GalleryImage name="singers" lang={lang} />
          <GalleryImage name="child" lang={lang} order={1} />
        </div>
        <div className="essay-performances">
          <motion.h3 {...reveal}>{essay.performances}</motion.h3>
          <div className="essay-films">
            {dance.exhibits.map((film, index) => <motion.figure key={film.id} {...reveal}
              transition={{ ...reveal.transition, delay: reveal.transition.duration ? index * 0.07 : 0 }}>
              <ImpactVideo youtubeUrl={film.youtubeUrl} title={film.title} editorial lang={lang} />
              <figcaption>{film.title}</figcaption>
            </motion.figure>)}
          </div>
        </div>
      </div>
    </section>

    <section className="essay-games" aria-labelledby="impact-games">
      <PhotoWindow name="procession" lang={lang}>
        <motion.h2 {...reveal} id="impact-games">{games.title}</motion.h2>
      </PhotoWindow>
      <div className="essay-wrap essay-chapter">
        <motion.p {...reveal} className="essay-overview">{essay.games}</motion.p>
        <article className="essay-bout">
          <GalleryImage name="grip" lang={lang} />
          <div className="essay-stack">
            <Passage story={stories.wrestling} />
            <div className="essay-pair">
              <GalleryImage name="rest" lang={lang} order={1} />
              <GalleryImage name="match" lang={lang} order={2} />
            </div>
          </div>
        </article>
        <div className="essay-play">
          <article className="essay-stack">
            <GalleryImage name="game" lang={lang} />
            <Passage story={stories.shagaa} />
            <GalleryImage name="targets" lang={lang} />
          </article>
          <article className="essay-stack">
            <GalleryImage name="archer" lang={lang} order={1} />
            <Passage story={stories.archery} />
          </article>
        </div>
      </div>
    </section>

    <section className="essay-heritage" aria-labelledby="impact-heritage">
      <PhotoWindow name="ger" lang={lang}>
        <motion.h2 {...reveal} id="impact-heritage">{essay.heritage}</motion.h2>
      </PhotoWindow>
      <div className="essay-wrap essay-chapter">
        <motion.p {...reveal} className="essay-overview">{heritage.introduction}</motion.p>
        <div className="essay-memory">
          <GalleryImage name="banner" lang={lang} />
          <div className="essay-stack">
            <Passage story={stories["stories-language"]} />
            <Passage story={stories["traditional-dress"]} />
          </div>
          <GalleryImage name="field" lang={lang} order={1} />
        </div>
        <div className="essay-customs">
          <article className="essay-stack">
            <GalleryImage name="stall" lang={lang} />
            <Passage story={stories["naadam-customs"]} />
          </article>
          <article className="essay-stack">
            <GalleryImage name="interior" lang={lang} order={1} />
            <Passage story={stories["ger-craftsmanship"]} />
          </article>
        </div>
      </div>
    </section>

    <section className="essay-wrap essay-closing" aria-label={essay.children}>
      <GalleryImage name="youth" lang={lang} />
      <motion.p {...reveal}>{essay.closing}</motion.p>
    </section>
  </main>;
}
