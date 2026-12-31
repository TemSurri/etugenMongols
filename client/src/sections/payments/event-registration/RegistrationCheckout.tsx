import { CheckoutLayout, checkoutInput, checkoutInset } from "../CheckoutLayout";
import DonationSummary from "../donation/components/DonationSummary";
import DonationExistingPayment from "../donation/components/DonationExistingPayment";
import { DONATION_COPY } from "../donation/content/donationCopy";
import RegistrationOverlay from "./RegistrationOverlay";
import { paymentMedia } from "../media";
import { lazy, Suspense, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { useAuth } from "../../auth/hooks/useAuth";
import type { Initiative } from "../../initiatives/contracts";
import { remainingSpotsLabel } from "../../events/model/eventRegistration";
import type { Lang } from "../../../context/language";
import type { Participant } from "../../registrations/contracts";
import { registerUser, registrationError, refreshRegistrationCsrf } from "../../registrations/userRegistrationApi";
import { canResumeRegistration } from "../../registrations/userRegistrationContracts";
import { resumeDonationPayment, cancelDonationPayment, verifyDonationSession } from "../donation/api/donationApi";
import { canResumeDonation, type PaymentResult } from "../donation/contracts/donationContracts";
const RegistrationPayment = lazy(() => import("./RegistrationPayment"));
const blank = (): Participant => ({ firstName: "", lastName: "", email: null });

export default function RegistrationCheckout({ item, lang, back }: { item: Initiative; lang: Lang; back: string }) {
  const { user, clearAuth, sessionError } = useAuth();
  const t = (en: string, mn: string) => lang === "mn" ? mn : en;
  const [payer, setPayer] = useState({ payeeFName: user?.firstName ?? "", payeeLName: user?.lastName ?? "", payeeEmail: user?.email ?? "" });
  const [rows, setRows] = useState<{ key: number; person: Participant }[]>([]);
  const rowKey = useRef(1);
  const lock = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [existing, setExisting] = useState<PaymentResult | null>(null);
  const [secret, setSecret] = useState<string | null>(() => new URLSearchParams(window.location.search).get("payment_intent_client_secret"));
  const [estimate, setEstimate] = useState<number | undefined>();
  const [recovery, setRecovery] = useState(false);
  const total = item.registrationCost === null ? null : item.registrationCost * rows.length;
  const money = (cents: number) => new Intl.NumberFormat(lang === "mn" ? "mn-MN" : "en-CA", { style: "currency", currency: "CAD" }).format(cents / 100);
  const eligible = item.registerable && item.registrationCost !== null && item.availableSpots !== null && item.availableSpots > 0;
  const spotsLabel = remainingSpotsLabel(item.availableSpots, lang);
  const messages = {
    INVALID_REGISTRANTS: t("Add at least one registrant and check their details.", "Бүртгүүлэгч нэмж, мэдээллийг шалгана уу."),
    INSUFFICIENT_SPOTS: t("There are not enough spots for this group. Remove registrants or choose another initiative.", "Энэ бүлэгт хүрэлцэх сул орон тоо алга. Бүртгүүлэгчийн тоог багасгана уу."),
    NOT_REGISTERABLE: t("Registration is no longer available.", "Бүртгэл одоо нээлттэй биш байна."),
    INVALID_COST: t("The registration price is unavailable. Please contact us.", "Бүртгэлийн төлбөр тодорхойгүй. Бидэнтэй холбогдоно уу."),
  };
  async function run(task: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true; setBusy(true); setError("");
    try { await refreshRegistrationCsrf(); await task(); } catch (e) { setError(registrationError(e, lang === "mn")); } finally { lock.current = false; setBusy(false); }
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!eligible || done || existing || secret || recovery) return;
    if (!rows.length || rows.some(r => !r.person.firstName.trim() || !r.person.lastName.trim()) || !payer.payeeFName.trim() || !payer.payeeLName.trim()) { setError(messages.INVALID_REGISTRANTS); return; }
    await run(async () => {
      if (sessionError) throw new Error("Session unavailable");
      if ((user || localStorage.getItem("wasLoggedIn") === "true") && !await verifyDonationSession()) {
        clearAuth(); setError(t("Your session expired. Sign in again before registering.", "Нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.")); return;
      }
      setRecovery(true);
      const result = await registerUser({ initiativeId: item.id, ...payer, payeeFName: payer.payeeFName.trim(), payeeLName: payer.payeeLName.trim(), payeeEmail: payer.payeeEmail.trim(), registrants: rows.map(({ person }) => ({ firstName: person.firstName.trim(), lastName: person.lastName.trim(), email: person.email?.trim() || null })) });
      if (!result) { setError(t("A duplicate request is already being handled. Check your email or resume the pending payment.", "Давхардсан хүсэлтийг боловсруулж байна. Имэйлээ шалгах эсвэл төлбөрөө үргэлжлүүлнэ үү.")); return; }
      setRecovery(false);
      switch (result.result) {
        case "REGISTERED": setDone(true); window.dispatchEvent(new Event("activity-history-invalidated")); return;
        case "PAYMENT_REQUIRED": setEstimate(total ?? undefined); setSecret(result.payment.clientSecret); return;
        case "EXISTING_PAYMENT": setExisting(result.payment); return;
        default: setError(messages[result.result]);
      }
    });
  }
  const doneModal = done ? <RegistrationOverlay label={t("Registration confirmed", "Бүртгэл баталгаажлаа")}><section role="status" className="bg-white px-7 py-12 text-center sm:px-10"><h2 className="text-2xl font-semibold">{t("Registration confirmed", "Бүртгэл баталгаажлаа")}</h2><p className="mt-4">{t("Your registration is complete. No payment is needed. Look for your confirmation email.", "Бүртгэл амжилттай. Төлбөр шаардлагагүй. Баталгаажуулах имэйлээ шалгана уу.")}</p><Link className="mt-8 inline-flex min-w-48 items-center justify-center bg-[#303824] px-7 py-3.5 text-sm font-medium text-white" to={back}>{t("Back to details", "Мэдээлэл рүү буцах")}</Link></section></RegistrationOverlay> : null;
  const paymentModal = secret ? <Suspense fallback={<p role="status">{t("Loading payment…", "Төлбөр ачаалж байна…")}</p>}><RegistrationPayment key={secret} secret={secret} action={existing?.kind === "DONATION" ? "DONATION" : "EVENT_REGISTRATION"} lang={lang} estimate={estimate} returnUrl={window.location.origin + window.location.pathname} onCancel={() => { setSecret(null); setExisting(null); window.history.replaceState(null, "", window.location.pathname); }} onComplete={() => { window.dispatchEvent(new Event("activity-history-invalidated")); window.location.assign(back); }} /></Suspense> : null;
  const copy = { ...DONATION_COPY[lang],
    total: t("Estimated total", "Тооцоолсон нийт төлбөр"),
    checkout: item.registrationCost === 0 ? t("Complete registration", "Бүртгэлээ дуусгах") : t("Continue to payment", "Төлбөр рүү үргэлжлүүлэх"),
    processing: t("Preparing registration…", "Бүртгэл бэлтгэж байна…"),
    existingEventDescription: t("You already have a registration payment in progress. Resume that payment or cancel it before starting a new registration.", "Өмнөх бүртгэлийн төлбөр хүлээгдэж байна. Шинэ бүртгэлээс өмнө үргэлжлүүлэх эсвэл цуцална уу."),
  };
  const existingModal = existing && !secret ? <RegistrationOverlay compact label={copy.existingPaymentTitle}>
    <DonationExistingPayment embedded copy={copy} payment={existing} loading={busy} error={error || null} canContinue={canResumeRegistration(existing) || canResumeDonation(existing)}
      onContinue={() => {
        if (!canResumeRegistration(existing) && !canResumeDonation(existing)) return;
        void run(async () => { const nextSecret = await resumeDonationPayment(); if (!nextSecret) { setError(t("No active payment remains. Check your email before trying again.", "Идэвхтэй төлбөр олдсонгүй. Имэйлээ шалгана уу.")); return; } setEstimate(undefined); setSecret(nextSecret); });
      }}
      onCancel={() => void run(async () => { await cancelDonationPayment(); setExisting(null); })} />
  </RegistrationOverlay> : null;
  return <><form onSubmit={submit} aria-busy={busy}>
    <CheckoutLayout
      summary={
        <>
          <DonationSummary copy={copy} showStripe={(item.registrationCost ?? 0) > 0} breakdown={rows.length + " × " + (item.registrationCost === null ? "—" : money(item.registrationCost))} formattedAmount={total === null ? "—" : money(total)} submitting={busy} authLoading={!rows.length || !eligible || sessionError || recovery || done} error={error || null} />
          {recovery ? <div className="mt-4 space-y-3 text-sm"><p>{t("The previous request may have completed. Check your email or account before retrying.", "Өмнөх хүсэлт амжилттай болсон байж болно. Дахин оролдохоосоо өмнө имэйл эсвэл бүртгэлээ шалгана уу.")}</p><Link className="mr-4 underline" to="/account/registrations">{t("My registrations", "Миний бүртгэлүүд")}</Link><button type="button" disabled={busy} className="workspace-button-secondary" onClick={() => { setRecovery(false); setError(''); }}>{t("I checked — return to form", "Шалгасан — маягт руу буцах")}</button></div> : null}
        </>
      }
    >
      {!eligible && <p role="status">{t("Online registration is unavailable: registration must be open with a published price and available spots.", "Цахим бүртгэл одоогоор боломжгүй. Бүртгэл нээлттэй, төлбөр болон сул орон тоо тодорхой байх шаардлагатай.")}</p>}
      <fieldset disabled={busy || recovery || !eligible} className="min-w-0 space-y-5 disabled:opacity-60">
        <section aria-labelledby="payer-heading">
          <h2 id="payer-heading" className="text-lg font-semibold">{t("Payer information", "Төлөгчийн мэдээлэл")}</h2>
          <p className="mt-1 mb-3 text-sm leading-5 text-[#59604d]">
            {t("Add yourself as a registrant if you (the payer) are also attending.", "Хэрэв та (төлөгч) өөрөө оролцох бол өөрийгөө бүртгүүлэгчээр нэмээрэй.")}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">{([['payeeEmail', t('Email address', 'Имэйл хаяг')], ['payeeFName', t('First name', 'Нэр')], ['payeeLName', t('Last name', 'Овог')]] as const).map(([key, label]) => <label key={key} className={"text-sm font-medium " + (key === "payeeEmail" ? "sm:col-span-2" : "")}>{label}<input className={checkoutInput} required type={key === 'payeeEmail' ? 'email' : 'text'} autoComplete={key === 'payeeEmail' ? 'email' : key === 'payeeFName' ? 'given-name' : 'family-name'} value={payer[key]} onChange={e => setPayer({ ...payer, [key]: e.target.value })} /></label>)}</div>
        </section>

        <section aria-labelledby="registrants-heading" className={checkoutInset + " space-y-3"}>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="registrants-heading" className="text-lg font-semibold">{t("Registrants", "Бүртгүүлэгчид")}</h2>
              {eligible && spotsLabel && <p className="text-sm font-medium text-[#59604d]">{spotsLabel}</p>}
            </div>
          </div>
          {rows.map(({key, person}, index) => (
            <fieldset key={key} className="min-w-0 border border-[#b79c64]/60 bg-[#faf6eb] px-4 pt-3 pb-2">
              <legend className="px-2 text-base font-semibold text-[#303824]">{t("Registrant", "Бүртгүүлэгч")} {index + 1}</legend>
              <div className="grid gap-3 sm:grid-cols-2">{([['firstName', t('First name', 'Нэр')], ['lastName', t('Last name', 'Овог')], ['email', t('Email (optional)', 'Имэйл (заавал биш)')]] as const).map(([name,label]) => <label key={name} className={name === "email" ? "text-sm font-medium sm:col-span-2" : "text-sm font-medium"}>{label}<input required={name !== 'email'} type={name === 'email' ? 'email' : 'text'} className={checkoutInput} value={person[name] ?? ''} onChange={e => setRows(old => old.map(row => row.key === key ? { ...row, person: { ...row.person, [name]: e.target.value } } : row))} /></label>)}</div>
              <button type="button" className="mt-1 min-h-10 text-sm underline decoration-[#b79c64] underline-offset-4" onClick={() => setRows(old => old.filter(row => row.key !== key))}>
                {t("Remove registrant", "Бүртгүүлэгчийг хасах")}<span className="sr-only"> {index + 1}</span>
              </button>
            </fieldset>
          ))}
          <button type="button" className="workspace-button-secondary w-full" disabled={rows.length >= (item.availableSpots ?? 0)} onClick={() => {
            const key = rowKey.current++;
            setRows(old => [...old, { key, person: blank() }]);
          }}>
            <Plus size={16} aria-hidden="true" />
            {t("Add registrant", "Бүртгүүлэгч нэмэх")}
          </button>
        </section>
      </fieldset>
    </CheckoutLayout>
  </form>
    {doneModal}
    {paymentModal}
    {existingModal}
    {busy && !done && !secret && !existing && <RegistrationOverlay label={copy.processing}><div role="status" className="px-8 py-10 text-center"><img src={paymentMedia.logo} alt="" className="mx-auto h-16 w-16 object-contain motion-safe:animate-pulse" /><p className="request-shimmer mt-5 text-sm font-medium text-[#59604d]">{copy.processing}</p></div></RegistrationOverlay>}
  </>;
}
