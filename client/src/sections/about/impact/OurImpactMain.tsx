import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useAboutReveal } from "../shared/animations";
import { useEffect, useState } from "react";
import { ImpactVideo } from "./components/ImpactMedia";
import { GalleryImage, Passage, Photo, PhotoStack, PhotoWindow } from "./components/ImpactEditorialCategory";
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

const gamePhotos = {
  wrestling: ["rest", "match", "grip"],
  shagaa: ["targets", "game"],
  archery: ["archer"],
} as const;

const heritagePhotos = {
  "stories-language": ["banner", "field"],
  "traditional-dress": ["dress"],
  "ger-craftsmanship": ["raising", "interior"],
} as const;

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
      <motion.div {...reveal} className="essay-intro-copy">
        <p>
          {essay.opening}{" "}
          {essay.intro.map(part => typeof part === "string" ? part : (
            <a key={part.href} href={part.href}>{part.text}</a>
          ))}
        </p>
      </motion.div>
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
            <p>{essay.danceImpact}</p>
          </div>
        </motion.div>
        <div className="essay-films">
          {dance.exhibits.map(film => <motion.figure key={film.id} {...reveal}>
            <ImpactVideo youtubeUrl={film.youtubeUrl} title={film.title} editorial lang={lang} />
            <figcaption>{film.body}</figcaption>
          </motion.figure>)}
          <p>{essay.moreFilms}<a href="https://www.youtube.com/@etugenmongols" target="_blank" rel="noopener noreferrer">{essay.danceChannel}</a>.</p>
        </div>
      </div>
    </section>

    <section id="impact-games" className="essay-games" aria-labelledby="impact-games-title">
      <PhotoWindow name="procession" lang={lang}>
        <motion.h2 {...reveal} id="impact-games-title">{games.title}</motion.h2>
      </PhotoWindow>
      <div className="essay-wrap essay-chapter essay-games-spread">
        <motion.p {...reveal}>{essay.games}</motion.p>
        {Object.entries(gamePhotos).map(([id, photos]) => (
          <motion.figure key={id} {...reveal}>
            <PhotoStack names={photos} lang={lang} variant={id} />
            <figcaption><h3>{stories[id].title}</h3>{stories[id].body}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>

    <section id="impact-heritage" className="essay-heritage" aria-labelledby="impact-heritage-title">
      <PhotoWindow name="ger" lang={lang}>
        <motion.h2 {...reveal} id="impact-heritage-title">{essay.heritage}</motion.h2>
      </PhotoWindow>
      <div className="essay-wrap essay-chapter essay-history">
        <motion.p {...reveal} className="essay-overview">{essay.heritageIntro}</motion.p>
        {Object.entries(heritagePhotos).map(([id, photos]) => (
          <article key={id} className="essay-spread">
            <Passage story={stories[id]} />
            <motion.div {...reveal}>
              <PhotoStack names={photos} lang={lang} variant={id} />
            </motion.div>
          </article>
        ))}
      </div>
    </section>

    <section id="impact-community" aria-labelledby="impact-community-title">
      <PhotoWindow name="gathering" lang={lang}>
        <motion.h2 {...reveal} id="impact-community-title">{essay.community}</motion.h2>
      </PhotoWindow>
      <div className="essay-community">
        <div className="essay-wrap essay-chapter essay-neighbours">
          <motion.p {...reveal} className="essay-overview">{essay.communityIntro}</motion.p>
          <motion.div {...reveal} className="essay-community-photos">
            <PhotoStack variant="community" names={["winter", "stall"]} lang={lang} />
          </motion.div>
          <Passage story={stories["naadam-customs"]} />
        </div>
      </div>
    </section>

    <section id="impact-youth" aria-labelledby="impact-youth-title">
      <PhotoWindow name="race" lang={lang}>
        <motion.h2 {...reveal} id="impact-youth-title">{essay.children}</motion.h2>
      </PhotoWindow>
      <div className="essay-closing">
        <div className="essay-wrap">
          <motion.div {...reveal} className="essay-youth-intro">
            <p>{essay.youthIntro}</p>
            <p>{essay.youthSupport}</p>
          </motion.div>
        </div>
        <div className="essay-youth-band">
          <div className="essay-youth-photos essay-wrap">
            <GalleryImage name="youth" lang={lang} />
            <GalleryImage name="child" lang={lang} order={1} />
            <GalleryImage name="game" lang={lang} order={2} />
          </div>
        </div>
        <div className="essay-wrap essay-future">
          <Passage story={essay.future} />
        </div>
      </div>
    </section>

    <nav className="essay-explore" aria-label={essay.explore.title}>
      <motion.div {...reveal} className="essay-wrap relative">
        <p className="mb-7 text-[#e0e4d8]">
          {essay.explore.intro}
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          {(["events", "programs", "gallery"] as const).map(page => (
            <Link
              key={page}
              to={`/${page}`}
              className="inline-flex min-h-14 items-center justify-center border border-white bg-white px-8 py-5 text-xs font-bold uppercase tracking-[0.22em] text-[#27301d] transition-colors duration-300 hover:bg-transparent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {essay.explore[page]}
            </Link>
          ))}
        </div>
      </motion.div>
    </nav>
  </main>;
}
