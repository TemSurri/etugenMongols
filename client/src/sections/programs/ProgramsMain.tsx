import { memo } from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { COPY, type Lang } from "./content/ProgramsMainContent";
import PublishedPrograms from "./PublishedPrograms";
import DirectoryLayout from "../../components/public/DirectoryLayout";

type ProgramArea = { title: string; href: string };
function ProgramTopicLink({ area, lang }: { area: ProgramArea; lang: Lang }) {
  return <li>
    <a href={area.href} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between gap-4 py-3 text-sm font-semibold leading-6 text-[#303824] underline-offset-4 transition-colors duration-300 hover:text-[#8a6c22] hover:underline motion-reduce:duration-0">
      <span>{area.title}<span className="sr-only">{lang === "mn" ? " — Гадаад мэдээллийн сайт, шинэ цонхонд нээгдэнэ" : " — External information, opens in a new tab"}</span></span>
      <ExternalLink aria-hidden="true" size={16} className="shrink-0 text-[#9a7b26]" />
    </a>
  </li>;
}

function ProgramsMain({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const [beforeEvents, afterEvents] = copy.plansBody.split("{events}");
  return <DirectoryLayout title={copy.title} aside={
    <section aria-labelledby="about-programs-title">
      <div className="directory-about programs-about -mx-4 -mt-4 p-4 sm:-mx-8 sm:-mt-8 sm:p-8 lg:-mx-6 lg:-mt-6 lg:p-6 xl:-mx-8 xl:-mt-8 xl:p-8">
        <h2 id="about-programs-title">{copy.plansTitle}</h2>
        <p className="mt-3 text-sm leading-6 text-[#59604d]">
          {beforeEvents}<Link to="/events" className="font-medium text-[#7d6324] underline underline-offset-4 transition-colors hover:text-[#303824]">{copy.eventsLabel}</Link>{afterEvents}
        </p>
      </div>
      <ul className="mt-3 divide-y divide-[#9a7b26]/25 border-b border-[#9a7b26]/25">
        {copy.areas.map((area) => <ProgramTopicLink key={area.href} area={area} lang={lang} />)}
      </ul>
    </section>
  }>
    <PublishedPrograms lang={lang} />
  </DirectoryLayout>;
}
export default memo(ProgramsMain);
