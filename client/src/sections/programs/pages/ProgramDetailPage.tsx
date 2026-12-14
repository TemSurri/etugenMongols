import { DetailSkeleton } from "../../../components/RequestLabel";
import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../../../context/useLanguage";
import Header from "../../../components/navigation/SiteHeader";
import Footer from "../../../components/navigation/SiteFooter";
import InitiativeDetailView from "../../events/detail/EventView";
import { usePublishedPrograms } from "../usePublishedPrograms";

export default function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, setLang } = useLanguage();
  const { items, loading, error, reload, hasLoaded } = usePublishedPrograms();
  const program = items.find(item => item.slug === slug);
  const t = (en: string, mn: string) => lang === "mn" ? mn : en;
  return <>
    <Header lang={lang} setLang={setLang} />
    {program ? <>
      <InitiativeDetailView key={program.id} event={program} lang={lang} />
      {error && <p role="status" className="bg-[#fffaf0] px-6 py-4 text-center text-sm text-[#59604d]">{t("Couldn’t refresh. Showing the last loaded program details.", "Мэдээллийг шинэчилж чадсангүй. Өмнөх хөтөлбөрийн мэдээллийг харуулж байна.")}</p>}
    </> : loading ? <main className="min-h-svh bg-[#fffaf0]"><DetailSkeleton label={t("Loading program…", "Хөтөлбөрийг ачаалж байна…")} /></main> : <main className="min-h-svh bg-[#fffaf0] px-6 pb-16 pt-36 text-center text-[#303824]">
      <h1 role={error ? "alert" : undefined} className="text-2xl font-semibold">{error ? t("We couldn’t load the program.", "Хөтөлбөрийг ачаалж чадсангүй.") : t("Program not found", "Хөтөлбөр олдсонгүй")}</h1>
      {!loading && (error || !hasLoaded) && <button type="button" className="mt-6 min-h-11 bg-[#303824] px-5 py-3 text-white" onClick={() => void reload()}>{t("Try again", "Дахин оролдох")}</button>}
      <Link to="/programs" className="mt-6 block py-3 text-sm text-[#7d6324] underline underline-offset-4">{t("Back to Programs", "Хөтөлбөрүүд рүү буцах")}</Link>
    </main>}
    <Footer />
  </>;
}
