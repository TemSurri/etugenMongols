import { memo } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { COPY, type Lang } from "./content/ProgramsMainContent";
import PublishedPrograms from "./PublishedPrograms";
import DirectoryLayout from "../../components/public/DirectoryLayout";
import { useEventEntrance } from "../events/hooks/useEventEntrance";

type ProgramArea = { title: string; href: string };
function ProgramTopicLink({ area, lang }: { area: ProgramArea; lang: Lang }) {
  const entrance = useEventEntrance();
  return <motion.li {...entrance}>
    <a href={area.href} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between gap-4 py-4 text-sm font-semibold leading-6 text-[#303824] underline-offset-4 transition-colors duration-300 hover:text-[#8a6c22] hover:underline motion-reduce:duration-0">
      <span>{area.title}<span className="sr-only">{lang === "mn" ? " — Гадаад мэдээллийн сайт, шинэ цонхонд нээгдэнэ" : " — External information, opens in a new tab"}</span></span>
      <ExternalLink aria-hidden="true" size={16} className="shrink-0 text-[#9a7b26]" />
    </a>
  </motion.li>;
}

function ProgramsMain({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const entrance = useEventEntrance();
  return <DirectoryLayout title={copy.title} aside={
    <section aria-labelledby="about-programs-title">
      <motion.div {...entrance}>
        <h2 id="about-programs-title" className="text-xl font-semibold tracking-tight">{copy.plansTitle}</h2>
        <p className="mt-3 text-sm leading-6 text-[#59604d]">{copy.plansBody} {lang === "mn" ? "Сэдэв бүрийн талаар гаднын мэдээллийн сайтаас дэлгэрүүлэн уншина уу." : "Explore the topics below through external learning resources."}</p>
      </motion.div>
      <ul className="mt-5 divide-y divide-[#9a7b26]/25 border-y border-[#9a7b26]/25">
        {copy.areas.map((area) => <ProgramTopicLink key={area.href} area={area} lang={lang} />)}
      </ul>
    </section>
  }>
    <PublishedPrograms lang={lang} />
  </DirectoryLayout>;
}
export default memo(ProgramsMain);
