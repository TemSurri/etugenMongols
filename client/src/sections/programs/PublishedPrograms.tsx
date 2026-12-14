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
  return <section aria-labelledby="published-programs-title" className="min-w-0">
    <DirectorySearch value={query} onChange={setQuery} label={t("Search programs", "Хөтөлбөр хайх")} lang={lang} />
    <motion.h2 {...entrance} id="published-programs-title" className="border-b border-[#303824]/15 pb-4 text-lg font-semibold tracking-tight sm:text-2xl">{t("Our programs", "Манай хөтөлбөрүүд")}</motion.h2>
    {error && <div role="alert" className="mt-5 text-sm text-[#667056]">
      <p>{hasLoaded ? t("Couldn’t refresh programs. Showing the last loaded information.", "Хөтөлбөрүүдийг шинэчилж чадсангүй. Өмнөх мэдээллийг харуулж байна.") : t("We couldn’t load programs. Please try again.", "Хөтөлбөрүүдийг ачаалж чадсангүй. Дахин оролдоно уу.")}</p>
      <button type="button" className="min-h-11 underline underline-offset-4" onClick={() => void reload()}>{t("Try again", "Дахин оролдох")}</button>
    </div>}
    {loading ? <div role="status" className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] items-start gap-4">
      <span className="sr-only">{t("Loading programs…", "Хөтөлбөрүүдийг ачаалж байна…")}</span>
      {[0, 1].map(index => <div key={index} aria-hidden="true" className="space-y-4"><div className="workspace-skeleton aspect-[16/9]" /><div className="workspace-skeleton h-6 w-2/3" /><div className="workspace-skeleton h-4 w-28" /></div>)}
    </div> : <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] items-start gap-4">
      {shown.map((item, index) => <InitiativeCard key={item.id} index={index} href={`/programs/${encodeURIComponent(item.slug)}`} image={initiativeCoverUrl(item.coverImage)} lang={lang} alt={initiativeCoverAlt(item, lang)}>
          <h3 className="break-words text-xl font-semibold">{initiativeTitle(item, lang)}</h3>
          <span className="inline-flex min-h-11 items-center text-sm font-semibold text-[#7d6324] underline underline-offset-4">{t("View program", "Хөтөлбөр үзэх")}</span>
      </InitiativeCard>)}
    </div>}
    {!loading && !!items.length && !shown.length && <p role="status" className="mt-6 text-sm text-[#667056]">{t("No programs match your search.", "Таны хайлтад тохирох хөтөлбөр олдсонгүй.")}</p>}
    {!loading && !error && !items.length && <p className="mt-6 text-sm text-[#667056]">{t("No programs have been announced yet. Check back for updates.", "Одоогоор хөтөлбөр зарлагдаагүй байна. Шинэ мэдээллийг хүлээнэ үү.")}</p>}
  </section>;
}
