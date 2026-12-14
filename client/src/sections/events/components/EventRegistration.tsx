import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { WorkspaceDialog } from "../../../components/workspace/WorkspaceDialog";
import type { ApiEvent, Lang } from "../types";
import { initiativeTitle } from "../../initiatives/format";
import { canRegisterForEvent } from "../model/eventRegistration";

const TRANSFER_EMAIL = "info@etugen-mongols";
// Only offer online checkout when the published initiative has usable pricing and capacity.
function OnlineRegistrationOption({ lang, onRegister }: { lang: Lang; onRegister?: () => void }) {
  return <div className="border border-[#303824]/15 p-5">
    <h3 className="text-lg font-semibold">{lang === "mn" ? "Цахим бүртгэл" : "Online registration"}</h3>
    {!onRegister && <p className="mt-2 text-sm text-[#667056]">{lang === "mn" ? "Цахим бүртгэл одоогоор боломжгүй" : "Online registration is currently unavailable"}</p>}
    <button type="button" disabled={!onRegister} onClick={onRegister} className="mt-5 min-h-11 border border-[#303824]/25 px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50">
      {lang === "mn" ? "Цахимаар бүртгүүлэх" : "Register online"}
    </button>
  </div>;
}

export default function EventRegistration({ event, lang }: { event: ApiEvent; lang: Lang }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [clipboard, setClipboard] = useState<"idle" | "copied" | "failed">("idle");
  const t = (en: string, mn: string) => lang === "mn" ? mn : en;
  const available = canRegisterForEvent(event);
  const supportsETransfer = event.type === "EVENT";
  const cost = event.registrationCost == null ? null : event.registrationCost === 0 ? t("Free", "Үнэгүй") : new Intl.NumberFormat(lang === "mn" ? "mn-MN" : "en-CA", { style: "currency", currency: "CAD", currencyDisplay: "code" }).format(event.registrationCost / 100);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(TRANSFER_EMAIL); setClipboard("copied"); }
    catch { setClipboard("failed"); }
  };
  return <div className="mt-7 border-t border-white/15 pt-5">
    {cost && <p className="mb-4 text-base text-white">{t("Registration cost", "Бүртгэлийн төлбөр")}: {cost}</p>}
    {available && event.availableSpots !== null && <p className="mb-3 text-sm font-medium text-white">{lang === "mn" ? "Сул орон тоо: " + event.availableSpots : event.availableSpots + (event.availableSpots === 1 ? " spot remaining" : " spots remaining")}</p>}
    {available ? <button type="button" onClick={() => { setClipboard("idle"); setOpen(true); }} className="min-h-11 bg-[#e0c56f] px-6 py-3 text-sm font-semibold text-[#27301d] transition-colors hover:bg-[#f0daa0]">
      {t("Register", "Бүртгүүлэх")}
    </button> : <p className="text-sm text-white/80">{t("Registration is not currently available.", "Бүртгэл одоогоор нээлттэй биш байна.")}</p>}
    <AnimatePresence>{open && available && <WorkspaceDialog square actions={<button type="button" onClick={() => setOpen(false)} className="min-h-11 border border-[#303824]/25 px-5 py-3 text-sm font-semibold">{t("Close", "Хаах")}</button>} lang={lang} title={t("Register", "Бүртгүүлэх") + " · " + initiativeTitle(event, lang)} onClose={() => setOpen(false)}>
      {cost && <p className="mb-5 text-base font-semibold">{t("Registration cost", "Бүртгэлийн төлбөр")}: {cost}</p>}
      <div className={supportsETransfer ? "grid gap-5 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]" : "grid gap-5"}>
        {supportsETransfer && <section className="min-w-0 border border-[#9a7b26]/40 p-5">
          <h3 className="text-lg font-semibold">{t("E-Transfer registration", "E-Transfer-ээр бүртгүүлэх")}</h3>
          <p className="mt-3 text-base leading-7">{event.registrationCost === 0
            ? t("No payment is required. Email your registration details to:", "Төлбөр төлөх шаардлагагүй. Бүртгэлийн мэдээллээ дараах хаягаар илгээнэ үү:")
            : t("Send your registration payment via Interac e-Transfer to:", "Бүртгэлийн төлбөрөө Interac e-Transfer-ээр дараах хаяг руу шилжүүлнэ үү:")}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="select-all break-all font-semibold">{TRANSFER_EMAIL}</span>
            <button type="button" onClick={() => void copyEmail()} className="min-h-11 border border-[#303824]/25 px-4 py-2 text-sm underline underline-offset-4">{t("Copy email", "Хаяг хуулах")}</button>
          </div>
          <p role="status" className="mt-2 text-sm text-[#59604d]">{clipboard === "copied" ? t("Email copied.", "Хаягийг хууллаа.") : clipboard === "failed" ? t("Couldn’t copy. Select the address above and copy it manually.", "Хуулж чадсангүй. Дээрх хаягийг сонгон гараар хуулна уу.") : ""}</p>
          {event.registrationCost === null && <p className="mt-3 text-sm leading-6 text-[#59604d]">{t("The registration cost has not been announced. Contact us before sending payment.", "Бүртгэлийн төлбөр хараахан зарлагдаагүй. Төлбөр илгээхээсээ өмнө бидэнтэй холбогдоно уу.")}</p>}
          <p className="mt-5 text-base leading-7">{t("Include the event name and the following registration details in your transfer message or email:", "Шилжүүлгийн утга эсвэл имэйлдээ арга хэмжээний нэр болон дараах бүртгэлийн мэдээллийг оруулна уу:")}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7">
            <li>{t("Full name of the primary registrant", "Үндсэн бүртгүүлэгчийн овог, нэр")}</li>
            <li>{t("Email address of the primary registrant", "Үндсэн бүртгүүлэгчийн имэйл хаяг")}</li>
            <li>{t("Full name of each additional guest", "Нэмэлт зочин бүрийн овог, нэр")}</li>
            <li>{t("Email address of each additional guest (optional)", "Нэмэлт зочин бүрийн имэйл хаяг (заавал биш)")}</li>
          </ul>
        </section>}
        <OnlineRegistrationOption lang={lang} onRegister={event.registrationCost !== null && event.availableSpots !== null && event.availableSpots > 0 ? () => navigate(`/${event.type === "PROGRAM" ? "programs" : "events"}/${encodeURIComponent(event.slug)}/register`) : undefined} />
      </div>
    </WorkspaceDialog>}</AnimatePresence>
  </div>;
}
