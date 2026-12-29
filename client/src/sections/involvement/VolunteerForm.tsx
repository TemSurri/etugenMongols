import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { RequestLabel } from "../../components/RequestLabel";
import type { Lang } from "../../context/language";
import { tr } from "../admin/model/adminUi";
import { applyToVolunteer } from "./volunteerApi";

const inputClass = "mt-2 block w-full min-w-0 border border-[#27301d]/25 bg-white px-3.5 py-3 text-[15px] font-normal text-[#27301d] transition-colors hover:border-[#27301d]/45 focus:border-[#927322] disabled:opacity-60";

export default function VolunteerForm({ lang }: { lang: Lang }) {
  const t = (en: string, mn: string) => tr(lang, en, mn);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [description, setDescription] = useState("");
  const lock = useRef(false);
  const sending = state === "sending";
  const fields = [
    ["firstName", t("First name", "Нэр"), "text", "given-name"],
    ["lastName", t("Last name", "Овог"), "text", "family-name"],
    ["email", t("Email address", "И-мэйл хаяг"), "email", "email"],
    ["phoneNumber", t("Phone number", "Утасны дугаар"), "tel", "tel"],
  ] as const;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    lock.current = true;
    setState("sending");
    try {
      await applyToVolunteer({
        firstName: value("firstName"), lastName: value("lastName"),
        email: value("email"), phoneNumber: value("phoneNumber"), desc: value("desc"),
      });
      setState("sent");
    } catch {
      setState("error");
    } finally {
      lock.current = false;
    }
  }

  return <div className="my-auto">
    <h2 className="text-2xl font-normal leading-tight tracking-tight md:text-3xl">
      {t("Volunteer application", "Сайн дурын ажилтны хүсэлт")}
    </h2>
    {state === "sent" ? (
      <div role="status" className="mt-6 flex items-start gap-3 border-l-2 border-[#526543] bg-[#e9eddf] p-5">
        <CheckCircle2 aria-hidden="true" className="shrink-0" />
        <div>
          <h3 className="font-semibold">{t("Application received", "Хүсэлтийг хүлээн авлаа")}</h3>
          <p className="mt-1 text-sm leading-6">{t("Thank you for offering your time. Our team will review your application.", "Цаг заваа зориулахыг хүссэн танд баярлалаа. Манай баг таны хүсэлттэй танилцана.")}</p>
        </div>
      </div>
    ) : (
      <form onSubmit={submit} aria-busy={sending}>
        <p className="mt-2 border-b border-[#303824]/15 pb-5 text-sm leading-6 text-[#59604d]">
          {t("Tell us how you’d like to help and how we can reach you. All fields are required.", "Хэрхэн туслахыг хүсэж байгаагаа болон холбоо барих мэдээллээ бичнэ үү. Бүх талбарыг бөглөнө үү.")}
        </p>
        <fieldset disabled={sending} className="my-5 grid gap-5 text-sm font-medium sm:grid-cols-2">
          {fields.map(([name, label, type, autoComplete]) => (
            <label key={name} className="min-w-0">{label}
              <input required name={name} type={type} autoComplete={autoComplete} maxLength={32}
                pattern={type === "email" ? undefined : ".*\\S.*"} className={inputClass} />
            </label>
          ))}
          <label className="min-w-0 sm:col-span-2">
            {t("How would you like to help?", "Та хэрхэн туслахыг хүсэж байна вэ?")}
            <textarea name="desc" required rows={4} maxLength={300} value={description}
              onChange={event => {
                const field = event.currentTarget;
                const next = field.value.slice(0, field.maxLength);
                field.setCustomValidity(next && !next.trim() ? t("Describe your interests.", "Сонирхлоо бичнэ үү.") : "");
                setDescription(next);
              }}
              className={inputClass + " h-[160px] resize-none"} />
            <span className="mt-2 block text-right text-xs text-[#59604d]">{description.length}/300</span>
          </label>
        </fieldset>
        {state === "error" && <p role="alert" className="mb-4 text-sm text-[#8b4a42]">
          {t("We couldn’t confirm your application. Check your details and try again.", "Хүсэлтийг баталгаажуулж чадсангүй. Мэдээллээ шалгаад дахин оролдоно уу.")}
        </p>}
        <button disabled={sending} className="inline-flex min-h-12 w-full items-center justify-center gap-3 bg-[#303824] px-6 py-3 text-sm font-semibold text-[#fffaf0] transition-colors hover:bg-[#435035] disabled:opacity-70 sm:w-auto">
          <RequestLabel busy={sending} idle={t("Submit application", "Хүсэлт илгээх")} pending={t("Submitting…", "Илгээж байна…")} />
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>
    )}
  </div>;
}
