import { motion } from "framer-motion";
import { useAboutReveal } from "../../shared/animations";
import { involvementMedia } from "../../../involvement/media";
import type { ReactNode } from "react";
import { aboutMedia } from "../../shared/media/aboutMedia";
import { siteMedia } from "../../../../media/siteMedia";
import type { Lang } from "../data/impactContent";
import { impactPhotoDimensions } from "../data/impactPhotoDimensions";

const { dance, stories, archery, wrestling, youthCulture, stampedeNaadam } = aboutMedia.impact;

const photographs = {
  welcome: [involvementMedia.donate.topRight, "Children smiling together at a community gathering", "Уулзалтаар хамтдаа инээмсэглэж буй хүүхдүүд"],
  gathering: [siteMedia.homeSlideshow[3], "Families gathered on the grass on a sunny day in Calgary", "Калгарид нартай өдөр зүлгэн дээр цугласан гэр бүлүүд"],
  winter: ["/images/gallery/winter2025/cover-low.webp", "Guests dancing together at the winter party", "Өвлийн баяраар хамтдаа бүжиглэж буй зочид"],
  raising: [siteMedia.homeSlideshow[0], "Fitting a wooden pole into the frame of a ger", "Гэрийн модыг угсарч буй нь"],
  dress: [siteMedia.homeSlideshow[1], "A group in colourful deels in front of a ger", "Гэрийн өмнө өнгө өнгийн дээлтэй хүмүүс"],
  singers: [dance[0], "Singers in white performing outdoors", "Задгай тайзнаа дуулж буй цагаан хувцастай дуучид"],
  dancer: [dance[1], "A dancer in black with arms outstretched", "Гараа дэлгэн бүжиглэж буй хар хувцастай бүжигчин"],
  child: [dance[2], "A young performer in blue and purple", "Хөх, нил ягаан хувцастай бяцхан бүжигчин"],
  stall: [stampedeNaadam[0], "A community food stall under a canopy", "Сүүдрэвч дор зассан хоолны ширээ"],
  banner: [stories[0], "A ceremonial standard above the gathering", "Олон түмний дунд мандсан цагаан туг"],
  deel: [stories[1], "A smiling man in a white deel and a child inside a ger", "Гэр дотор инээмсэглэж буй цагаан дээлтэй эрэгтэй, хүүхэд хоёр"],
  field: [stories[2], "A participant in red leans over a green platform", "Ногоон тавцан дээгүүр тонгойсон улаан дээлтэй оролцогч"],
  interior: [involvementMedia.donate.bottomLeft, "A table set inside a ger beneath its wooden roof poles", "Гэрийн унь доор зассан ширээ"],
  ger: [stories[3], "Carved figures beside the wooden lattice of a ger", "Гэрийн хананы дэргэдэх сийлбэрүүд"],
  procession: [archery[3], "Children and adults in traditional dress crossing the field", "Үндэсний хувцастай хүүхэд, томчууд талбайгаар алхаж байна"],
  rest: [wrestling[0], "Two wrestlers seated on the grass", "Зүлгэн дээр сууж буй хоёр бөх"],
  match: [wrestling[1], "Spectators watching a wrestling bout on the field", "Талбайд бөхийн барилдаан үзэж буй хүмүүс"],
  grip: [wrestling[2], "Two wrestlers in blue face each other on the grass", "Зүлгэн дээр учраа таарсан хөх зодогтой хоёр бөх"],
  race: [wrestling[3], "Children running across the grass toward the crowd", "Зүлгэн дээгүүр гүйж буй хүүхдүүд"],
  game: [archery[2], "Children gathered around colourful shagai", "Өнгө өнгийн шагай тойрон суусан хүүхдүүд"],
  targets: [archery[1], "A player beside the knuckle-bone targets", "Шагайн зурхайн дэргэдэх харваач"],
  archer: [archery[0], "An archer drawing his bow indoors", "Зааланд нумаа татаж буй харваач"],
  youth: [youthCulture[0], "Young people posing together in front of the stage", "Тайзны өмнө хамтдаа зургаа авахуулж буй залуус"],
} as const;

type PhotoName = keyof typeof photographs;

export function Photo({ name, lang }: { name: PhotoName; lang: Lang }) {
  const [src, en, mn] = photographs[name];
  const [width, height] = impactPhotoDimensions[src] ?? [1600, 1067];
  const opening = name === "deel";
  return <img className="essay-photo" src={src} alt={lang === "en" ? en : mn}
    width={width} height={height} loading={opening ? "eager" : "lazy"}
    fetchPriority={opening ? "high" : "auto"} decoding="async" />;
}

export function PhotoStack({ names, lang, variant }: {
  names: readonly PhotoName[];
  lang: Lang;
  variant: string;
}) {
  return <div className={`essay-stack essay-stack-${variant}`}>
    {names.map(name => names.length === 1
      ? <Photo key={name} name={name} lang={lang} />
      : <button key={name} type="button" onClick={event => event.currentTarget.focus({ preventScroll: true })}>
          <Photo name={name} lang={lang} />
        </button>
    )}
  </div>;
}

export function GalleryImage({ name, lang, order = 0 }: { name: PhotoName; lang: Lang; order?: number }) {
  const reveal = useAboutReveal();
  return <motion.div className={`essay-image essay-image-${name}`} {...reveal}
    transition={{ ...reveal.transition, delay: reveal.transition.duration ? order * 0.07 : 0 }}>
    <Photo name={name} lang={lang} />
  </motion.div>;
}

export function PhotoWindow({ name, lang, children }: {
  name: "deel" | "stage" | "procession" | "ger" | "gathering" | "race";
  lang: Lang;
  children: ReactNode;
}) {
  return <header className={`essay-window essay-${name}`}>
    <div className="essay-track">
      <div className="essay-frame">
        {name === "stage" ? <>
          <Photo name="singers" lang={lang} />
          <Photo name="dancer" lang={lang} />
          <Photo name="child" lang={lang} />
        </> : <Photo name={name} lang={lang} />}
      </div>
    </div>
    <div className="essay-title">{children}</div>
  </header>;
}

export function Passage({ story }: { story: { title: string; body?: string } }) {
  const reveal = useAboutReveal();
  return <motion.div className="essay-passage" {...reveal}>
    <h3>{story.title}</h3>
    {story.body?.split("\n\n").map(paragraph => <p key={paragraph}>{paragraph}</p>)}
  </motion.div>;
}
