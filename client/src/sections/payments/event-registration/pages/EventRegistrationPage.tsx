import { DetailSkeleton } from "../../../../components/RequestLabel";
import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../../../../context/useLanguage";
import { useAuth } from "../../../auth/hooks/useAuth";
import Header from "../../../../components/navigation/SiteHeader";
import Footer from "../../../../components/navigation/SiteFooter";
import { getPublishedEvents, getPublishedPrograms } from "../../../initiatives/api";
import type { Initiative } from "../../../initiatives/contracts";
import { initiativeTitle } from "../../../initiatives/format";
import RegistrationCheckout from "../RegistrationCheckout";
import DonationImages from "../../donation/components/DonationImages";
const RegistrationPayment = lazy(() => import("../RegistrationPayment"));

export default function EventRegistrationPage({ program = false }: { program?: boolean }) {
  const { slug } = useParams<{ slug: string }>();
  const { lang, setLang } = useLanguage();
  const { loading: authLoading } = useAuth();
  const [returnAction] = useState(() => new URLSearchParams(window.location.search).get("paymentKind") === "donation" ? "DONATION" as const : "EVENT_REGISTRATION" as const);
  const [returnSecret, setReturnSecret] = useState(() => new URLSearchParams(window.location.search).get("payment_intent_client_secret"));
  const [state, setState] = useState<{ slug?: string; program: boolean; item?: Initiative; error?: boolean } | null>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    void (program ? getPublishedPrograms() : getPublishedEvents()).then(items => {
      if (live) setState({ slug, program, item: items.find(item => item.slug === slug) });
    }).catch(() => { if (live) setState({ slug, program, error: true }); });
    return () => { live = false; };
  }, [slug, program, attempt]);
  const ready = state?.slug === slug && state?.program === program;
  const back = `/${program ? "programs" : "events"}/${encodeURIComponent(slug ?? "")}`;
  const t = (en: string, mn: string) => lang === "mn" ? mn : en;
  return <><Header lang={lang} setLang={setLang} /><main className="min-h-svh bg-[#fffaf0] text-[#303824]"><div className="grid min-h-svh items-start lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.72fr)]"><div className="min-w-0 px-6 pb-20 pt-32 sm:px-8 sm:pt-36 md:px-10 lg:px-14 lg:pb-24 lg:pt-40 xl:px-20"><div className="mx-auto w-full max-w-[700px]">
    <Link className="text-sm underline underline-offset-4" to={back}>{t("Back to details", "Мэдээлэл рүү буцах")}</Link>
    <h1 className="mt-5 text-4xl font-normal tracking-tight md:text-5xl">{t("Your registration", "Таны бүртгэл")}</h1>
    {ready && state?.item && <p className="mb-8 mt-4 text-lg text-[#59604d]">{initiativeTitle(state.item, lang)}</p>}
    {returnSecret ? <Suspense fallback={<p role="status" className="request-shimmer">{t("Loading payment…", "Төлбөр ачаалж байна…")}</p>}><RegistrationPayment action={returnAction} secret={returnSecret} lang={lang} returnUrl={window.location.origin + window.location.pathname} onCancel={() => setReturnSecret(null)} onComplete={() => { window.dispatchEvent(new Event("activity-history-invalidated")); window.location.assign(back); }} /></Suspense> : !ready || authLoading ? <DetailSkeleton checkout label={t("Loading registration…", "Бүртгэлийг ачаалж байна…")} /> : state?.error ? <div role="alert"><p>{t("Couldn’t load registration details.", "Бүртгэлийн мэдээллийг ачаалж чадсангүй.")}</p><button className="workspace-button-secondary mt-4" onClick={() => { setState(null); setAttempt(v => v + 1); }}>{t("Try again", "Дахин оролдох")}</button></div> : state?.item ? <RegistrationCheckout key={state.item.id} item={state.item} lang={lang} back={back} /> : <p>{t("This initiative is not available.", "Энэ арга хэмжээ олдсонгүй.")}</p>}
  </div></div><DonationImages /></div></main><Footer /></>;
}
