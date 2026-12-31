import { useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import FormThanks from "./FormThanks";
import { RequestLabel } from "../../components/RequestLabel";
import type { Lang } from "../../context/language";
import { tr } from "../admin/model/adminUi";
import { applyToVolunteer } from "./volunteerApi";

const inputClass = "mt-1.5 block w-full min-w-0 border border-[#27301d]/25 bg-white/80 px-3 py-2 text-[15px] font-normal leading-5 text-[#27301d] transition-colors hover:border-[#27301d]/45 focus:border-[#927322] disabled:opacity-60";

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

  return <div className="mx-auto max-w-xl">
    <h2 className="involvement-subtitle mb-5">
      {t("Volunteer profile", "Сайн дурын ажилтны танилцуулга")}
    </h2>
    <div className="@container border border-[#b79c64]/60 bg-[#fffdf8] p-4 shadow-[inset_0_2px_5px_#30382408] sm:p-5">
    {state === "sent" ? (
      <FormThanks lang={lang} message={t("We’ve received your volunteer profile. We’ll be in touch if we find an opportunity that matches your interests.", "Таны танилцуулгыг хүлээн авлаа. Таны сонирхолд нийцсэн сайн дурын ажил гарвал бид тантай холбогдоно.")} />
    ) : (
      <form onSubmit={submit} aria-busy={sending}>
        <p className="text-sm leading-5 text-[#505a44]">
          {t("Tell us how you’d like to help and how we can reach you. All fields are required.", "Хэрхэн туслахыг хүсэж байгаагаа болон холбоо барих мэдээллээ бичнэ үү. Бүх талбарыг бөглөнө үү.")}
        </p>
        <fieldset disabled={sending} className="my-4 grid grid-cols-2 gap-3 text-sm font-medium">
          {fields.map(([name, label, type, autoComplete]) => (
            <label key={name} className={type === "text" ? "min-w-0" : "col-span-2 min-w-0 @[26rem]:col-span-1"}>{label}
              <input required name={name} type={type} autoComplete={autoComplete} maxLength={32}
                pattern={type === "email" ? undefined : ".*\\S.*"} className={inputClass} />
            </label>
          ))}
          <label className="col-span-2 min-w-0">
            {t("How would you like to help?", "Та хэрхэн туслахыг хүсэж байна вэ?")}
            <textarea name="desc" required rows={4} maxLength={300} value={description}
              onChange={event => {
                const field = event.currentTarget;
                const next = field.value.slice(0, field.maxLength);
                field.setCustomValidity(next && !next.trim() ? t("Describe your interests.", "Сонирхлоо бичнэ үү.") : "");
                setDescription(next);
              }}
              className={inputClass + " h-28 resize-none"} />
            <span className="mt-2 block text-right text-xs text-[#59604d]">{description.length}/300</span>
          </label>
        </fieldset>
        {state === "error" && <p role="alert" className="mb-4 text-sm text-[#8b4a42]">
          {t("We couldn’t confirm your volunteer profile. Check your details and try again.", "Таны танилцуулгыг баталгаажуулж чадсангүй. Мэдээллээ шалгаад дахин оролдоно уу.")}
        </p>}
        <button disabled={sending} className="inline-flex min-h-10 items-center justify-center gap-3 bg-[#303824] px-5 py-2 text-sm font-semibold text-[#fffaf0] transition-colors hover:bg-[#435035] disabled:opacity-70">
          <RequestLabel busy={sending} idle={t("Submit profile", "Танилцуулга илгээх")} pending={t("Submitting…", "Илгээж байна…")} />
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>
    )}
    </div>
  </div>;
}
