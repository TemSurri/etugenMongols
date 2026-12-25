import { Link } from "react-router-dom";
import { ArrowRight, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { usePublicEntrance } from "../../components/public/usePublicEntrance";
import { useState } from "react";
import { usePublishedPrograms } from "./usePublishedPrograms";
import type { Lang } from "../../context/language";
import { initiativeTitle } from "../initiatives/format";
import { initiativeCoverAlt, initiativeCoverUrl } from "../initiatives/images";
import InitiativeCard from "../../components/public/InitiativeCard";
import DirectorySearch from "../../components/public/DirectorySearch";

export default function PublishedPrograms({ lang }: { lang: Lang }) {
  const entrance = usePublicEntrance();
  const t = (en: string, mn: string) => lang === "mn" ? mn : en;
  const [query, setQuery] = useState("");
  const { items, loading, error, hasLoaded, reload } = usePublishedPrograms();
  const search = query.trim().toLocaleLowerCase();
  const shown = items.filter(item => [item.titleEn, item.titleMn, item.descriptionEn, item.descriptionMn, item.location, ...item.dates].some(value => value?.toLocaleLowerCase().includes(search)));
  return <section aria-labelledby="published-programs-title" className="directory-main flex h-full min-w-0 flex-col gap-6">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <h2 id="published-programs-title" className="directory-heading flex-1">{t("Our programs", "Манай хөтөлбөрүүд")}</h2>
      <DirectorySearch value={query} onChange={setQuery} label={t("Search programs", "Хөтөлбөр хайх")} lang={lang} />
    </div>
    {error && <div role="alert" className="directory-notice">
      <p>{hasLoaded ? t("Couldn’t refresh programs. Showing the last loaded information.", "Хөтөлбөрүүдийг шинэчилж чадсангүй. Өмнөх мэдээллийг харуулж байна.") : t("We couldn’t load programs. Please try again.", "Хөтөлбөрүүдийг ачаалж чадсангүй. Дахин оролдоно уу.")}</p>
      <button type="button" onClick={() => void reload()}><RefreshCw aria-hidden="true" size={15} />{t("Try again", "Дахин оролдох")}</button>
    </div>}
    {loading ? <div role="status" className="program-grid">
      <span className="sr-only">{t("Loading programs…", "Хөтөлбөрүүдийг ачаалж байна…")}</span>
      {[0, 1].map(index => <div key={index} aria-hidden="true" className="workspace-skeleton aspect-square" />)}
    </div> : !!shown.length && <div className="program-grid">
      {shown.map((item, index) => <InitiativeCard key={item.id} index={index} href={`/programs/${encodeURIComponent(item.slug)}`} image={initiativeCoverUrl(item.coverImage)} lang={lang} alt={initiativeCoverAlt(item, lang)}>
          <h3 className="program-name">{initiativeTitle(item, lang)}</h3>
          <span className="flex items-center justify-between gap-2 text-sm font-semibold text-[#f1d38c]">{t("View program", "Хөтөлбөр үзэх")}<ArrowRight size={17} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" /></span>
      </InitiativeCard>)}
    </div>}
    {!loading && !!items.length && !shown.length && <p role="status" className="directory-notice">{t("No programs match your search.", "Таны хайлтад тохирох хөтөлбөр олдсонгүй.")}</p>}
    {!loading && !error && !items.length && <p className="directory-notice">{t("No programs have been announced yet. Check back for updates.", "Одоогоор хөтөлбөр зарлагдаагүй байна. Шинэ мэдээллийг хүлээнэ үү.")}</p>}
    {!loading && <motion.div {...entrance} className="directory-support program-support">
      <h2>{t("Help make these programs possible", "Хөтөлбөрүүдээ хамтдаа хэрэгжүүлье")}</h2>
      <div>
        <Link to="/get-involved/volunteer">{t("Volunteer With Us", "Сайн дурын ажилтан болох")}</Link>
        <Link to="/get-involved/donate">{t("Donate", "Хандив өгөх")}</Link>
        <Link to="/contact?type=SPONSORSHIP">{t("Sponsor a Program", "Хөтөлбөр ивээн тэтгэх")}</Link>
        <Link to="/contact?type=PARTNERSHIP">{t("Partner With Us", "Хамтран ажиллах")}</Link>
      </div>
    </motion.div>}
  </section>;
}
