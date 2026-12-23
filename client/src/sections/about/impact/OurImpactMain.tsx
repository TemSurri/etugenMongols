import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useAboutReveal } from "../shared/animations";
import { useEffect, useState } from "react";
import { ImpactVideo } from "./components/ImpactMedia";
import { GalleryImage, Passage, Photo, PhotoWindow } from "./components/ImpactEditorialCategory";
import { getImpactCategories } from "./data/impactCategories";
import { essayContent, impactContent, type Lang } from "./data/impactContent";
import "./styles/impactGallery.css";
import "./styles/impactEditorial.css";

function ScrollCue({ label }: { label: string }) {
  const reveal = useAboutReveal();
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

  return <motion.button type="button" className="essay-cue" aria-label={label} disabled={dismissed}
    initial={{ opacity: reveal.initial.opacity }} whileInView={{ opacity: 1 }}
    viewport={reveal.viewport} transition={reveal.transition}
    style={{ animationDelay: `${reveal.transition.duration}s` }}
    onClick={() => {
      const intro = document.getElementById("impact-intro");
      intro?.focus({ preventScroll: true });
      intro?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }} />;
}

export default function OurImpactMain({ lang }: { lang: Lang }) {
  const copy = impactContent[lang];
  const essay = essayContent[lang];
  const categories = getImpactCategories(lang);
  const byId = Object.fromEntries(categories.map(category => [category.id, category]));
  const dance = byId["dance-music"];
  const games = byId["practice-tradition"];
  const stories = Object.fromEntries(categories.flatMap(category =>
    category.exhibits.map(story => [story.id, story] as const)
  ));

  const reveal = useAboutReveal();

  return <main className="impact-essay" lang={lang}>
    <div className="essay-opening">
      <PhotoWindow name="deel" lang={lang}>
        <motion.h1 {...reveal}>{copy.title}</motion.h1>
      </PhotoWindow>
      <ScrollCue label={essay.scroll} />
    </div>
    <div id="impact-intro" className="essay-intro" tabIndex={-1}>
      <GalleryImage name="welcome" lang={lang} />
      <motion.p {...reveal}>
        {essay.intro.map(part => typeof part === "string" ? part : (
          <a key={part.href} href={part.href}>{part.text}</a>
        ))}
      </motion.p>
    </div>

    <section id="impact-dance" aria-labelledby="impact-dance-title">
      <PhotoWindow name="stage" lang={lang}>
        <motion.h2 {...reveal} id="impact-dance-title">{essay.dance}</motion.h2>
      </PhotoWindow>
      <div className="essay-wrap essay-chapter essay-spread essay-arts">
        <motion.div {...reveal} className="essay-copy">
          <p>{essay.danceIntro}<Link to="/events">{essay.danceEvents}</Link>{essay.dancePractice}</p>
          <div className="essay-window essay-dance-intro">
            <div className="essay-track" aria-hidden="true">
              <div className="essay-frame"><Photo name="dancer" lang={lang} /></div>
            </div>
            <p>{essay.danceImpact}<a href="https://www.youtube.com/@etugenmongols" target="_blank" rel="noopener noreferrer">{essay.danceChannel}</a>.</p>
          </div>
        </motion.div>
        <div className="essay-films">
          {dance.exhibits.map(film => <motion.figure key={film.id} {...reveal}>
            <ImpactVideo youtubeUrl={film.youtubeUrl} title={film.title} editorial lang={lang} />
            <figcaption>{film.body}</figcaption>
          </motion.figure>)}
        </div>
      </div>
    </section>

    <section id="impact-games" className="essay-games" aria-labelledby="impact-games-title">
      <PhotoWindow name="procession" lang={lang}>
        <motion.h2 {...reveal} id="impact-games-title">{games.title}</motion.h2>
      </PhotoWindow>
      <div className="essay-wrap essay-chapter">
        <article className="essay-spread essay-bout">
          <div className="essay-copy">
            <motion.p {...reveal} className="essay-overview">{essay.games}</motion.p>
            <Passage story={stories.wrestling} />
            <div className="essay-wrestlers">
              <GalleryImage name="rest" lang={lang} />
              <GalleryImage name="match" lang={lang} order={1} />
            </div>
          </div>
          <GalleryImage name="grip" lang={lang} />
        </article>
        <div className="essay-spread essay-play">
          <div className="essay-game-photos">
            <GalleryImage name="game" lang={lang} />
            <GalleryImage name="targets" lang={lang} order={1} />
          </div>
          <GalleryImage name="archer" lang={lang} />
          <div className="essay-copy">
            <Passage story={stories.shagaa} />
            <Passage story={stories.archery} />
          </div>
        </div>
      </div>
    </section>

    <section id="impact-heritage" className="essay-heritage" aria-labelledby="impact-heritage-title">
      <PhotoWindow name="ger" lang={lang}>
        <motion.h2 {...reveal} id="impact-heritage-title">{essay.heritage}</motion.h2>
      </PhotoWindow>
      <div className="essay-wrap essay-chapter">
        <div className="essay-history">
          <motion.p {...reveal} className="essay-overview">{essay.heritageIntro}</motion.p>
          <div className="essay-columns">
            <Passage story={stories["stories-language"]} />
            <Passage story={stories["traditional-dress"]} />
          </div>
          <div className="essay-portraits">
            <GalleryImage name="dress" lang={lang} />
            <GalleryImage name="banner" lang={lang} order={1} />
            <GalleryImage name="field" lang={lang} order={2} />
          </div>
        </div>
        <article className="essay-spread essay-home">
          <Passage story={stories["ger-craftsmanship"]} />
          <div className="essay-pair">
            <GalleryImage name="raising" lang={lang} />
            <GalleryImage name="interior" lang={lang} order={1} />
          </div>
        </article>
      </div>
    </section>

    <section id="impact-community" aria-labelledby="impact-community-title">
      <PhotoWindow name="gathering" lang={lang}>
        <motion.h2 {...reveal} id="impact-community-title">{essay.community}</motion.h2>
      </PhotoWindow>
      <div className="essay-wrap essay-chapter">
        <article className="essay-spread essay-neighbours">
          <div className="essay-copy">
            <motion.p {...reveal} className="essay-overview">{essay.communityIntro}</motion.p>
            <Passage story={essay.neighbours} />
          </div>
          <GalleryImage name="winter" lang={lang} />
        </article>
        <article className="essay-spread essay-celebrations">
          <GalleryImage name="stall" lang={lang} />
          <div className="essay-copy">
            <Passage story={stories["naadam-customs"]} />
            <Passage story={essay.stampede} />
          </div>
        </article>
      </div>
    </section>

    <section id="impact-youth" aria-labelledby="impact-youth-title">
      <PhotoWindow name="race" lang={lang}>
        <motion.h2 {...reveal} id="impact-youth-title">{essay.children}</motion.h2>
      </PhotoWindow>
      <div className="essay-wrap essay-chapter essay-closing">
        <div className="essay-spread essay-friends">
          <div className="essay-copy">
            <motion.p {...reveal} className="essay-overview">{essay.youthIntro}</motion.p>
            <Passage story={essay.friends} />
          </div>
          <GalleryImage name="youth" lang={lang} />
        </div>
        <div className="essay-spread essay-future">
          <div className="essay-pair">
            <GalleryImage name="child" lang={lang} />
            <GalleryImage name="picnic" lang={lang} order={1} />
          </div>
          <Passage story={essay.future} />
        </div>
      </div>
    </section>
  </main>;
}
