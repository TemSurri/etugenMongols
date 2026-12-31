import { ArrowRight, ChevronDown, LoaderCircle } from "lucide-react";
import FormThanks from "../involvement/FormThanks";
import { useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { RequestLabel } from "../../components/RequestLabel";
import type { Lang } from "../../context/language";
import { requestError } from "../admin/model/adminUi";
import { contactTypes, fields, labels, submitContact, type ContactType } from "./api";

const contactFields = [
  { name: "fName", autoComplete: "given-name", type: "text", maxLength: 100 },
  { name: "lName", autoComplete: "family-name", type: "text", maxLength: 100 },
  { name: "email", autoComplete: "email", type: "email", maxLength: 254 },
  { name: "phone", autoComplete: "tel", type: "tel", maxLength: 30 },
] as const;
const emptyDetails = { fName: "", lName: "", email: "", phone: "" };
const input = "mt-1.5 block w-full border border-[#27301d]/25 bg-white/80 px-3 py-2 text-[15px] font-normal leading-5 text-[#27301d] transition-colors hover:border-[#27301d]/45 focus:border-[#927322] disabled:opacity-60";

export default function ContactForm({ lang, initialType }: { lang: Lang; initialType?: ContactType }) {
  const [active, setActive] = useState<ContactType | undefined>(initialType ?? "GENERAL");
  const accordion = useRef<HTMLDivElement>(null);
  const [details, setDetails] = useState(emptyDetails);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const lock = useRef(false);
  const t = (en: string, mn: string) => lang === "mn" ? mn : en;
  const label = (key: string) => labels[key][lang === "mn" ? 1 : 0];
  const categories = {
    GENERAL: {
      title: t("General inquiries", "Ерөнхий асуулт"),
      description: t("Ask about events or programs, share feedback, or offer an item to donate or lend.", "Арга хэмжээ, хөтөлбөрийн талаар асууж, санал хүсэлтээ хуваалцах эсвэл хандивлах, түр хэрэглүүлэх эд зүйлээ танилцуулаарай."),
      message: t("Message", "Зурвас"),
    },
    SPONSORSHIP: {
      title: label("SPONSORSHIP"),
      description: t("Tell us which event or program you’d like to support and how.", "Ямар арга хэмжээ, хөтөлбөрийг хэрхэн дэмжихийг хүсэж байгаагаа бичээрэй."),
      message: label("proposal"),
    },
    PARTNERSHIP: {
      title: label("PARTNERSHIP"),
      description: t("Share your idea for working together and what you hope to achieve.", "Хамтран ажиллах санаа болон хүрэхийг хүсэж буй үр дүнгээ бичээрэй."),
      message: label("proposal"),
    },
    PRIVACY: {
      title: label("PRIVACY"),
      description: t("Request account deletion, correction or deletion of personal data, or photo removal. Include relevant links, never passwords.", "Бүртгэлээ устгуулах, хувийн мэдээллээ засуулах, устгуулах эсвэл зургаа хасуулах хүсэлтээ илгээнэ үү. Холбоос оруулж болно. Нууц үгээ бүү бичээрэй."),
      message: t("Your privacy request", "Таны нууцлалын хүсэлт"),
    },
  };

  // Measure the full forms inside their clipping wrappers, even when collapsed.
  // Reserve one expanded panel so switching categories never resizes the photo.
  useLayoutEffect(() => {
    const list = accordion.current;
    if (!list) return;
    const headings = Array.from(list.querySelectorAll("h3"));
    const forms = Array.from(list.querySelectorAll("form"));
    function measure() {
      if (!list) return;
      const gap = parseFloat(getComputedStyle(list).rowGap);
      const headers = headings.reduce((sum, el) => sum + el.getBoundingClientRect().height, 0);
      const tallest = Math.max(...forms.map(form => form.getBoundingClientRect().height));
      list.style.minHeight = Math.ceil(headers + gap * (headings.length - 1) + tallest) + "px";
    }
    measure();
    const observer = new ResizeObserver(measure);
    [...headings, ...forms].forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function toggle(type: ContactType) {
    if (lock.current) return;
    setActive(active === type ? undefined : type);
    setDone(false);
    setError("");
  }

  async function submit(e: FormEvent<HTMLFormElement>, type: ContactType) {
    e.preventDefault();
    if (lock.current || active !== type) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    if ([...Object.keys(details), ...fields[type]].some(key => !value(key))) {
      setError(t("Complete every field.", "Бүх талбарыг бөглөнө үү."));
      return;
    }
    lock.current = true;
    setBusy(true);
    setError("");
    setDone(false);
    try {
      await submitContact({
        type, fName: value("fName"), lName: value("lName"), email: value("email"), phone: value("phone"),
        payload: Object.fromEntries(fields[type].map(key => [key, value(key)])),
      });
      setDone(true);
      setDetails(emptyDetails);
      form.reset();
    } catch (err) {
      setError(requestError(err, lang));
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return <>
    <h2 className="involvement-subtitle mb-5">
      {t("How can we help?", "Бид танд хэрхэн туслах вэ?")}
    </h2>
    <div ref={accordion} className="flex flex-col gap-2">
      {contactTypes.map(type => {
        const open = active === type;
        const category = categories[type];
        const id = "inquiry-" + type;
        const messageField = fields[type][fields[type].length - 1];
        return <div key={type}>
          <h3>
            <button
              type="button" id={id + "-title"} aria-expanded={open} aria-controls={id}
              disabled={busy} onClick={() => toggle(type)}
              className="flex min-h-12 w-full items-center gap-3 bg-[#f2eddf] px-4 py-3 text-left text-base font-semibold transition-colors hover:bg-[#e7e7da] aria-expanded:bg-[#303824] aria-expanded:text-[#fffaf0]"
            >
              <ChevronDown aria-hidden="true" size={18} strokeWidth={1.5}
                className={`motion-safe:transition-transform motion-safe:duration-200 ${open ? "rotate-180" : ""}`} />
              {category.title}
            </button>
          </h3>
          <div id={id} inert={!open}
            className={"grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-200 " +
              (open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
            <div className="-mx-1 min-h-0 overflow-hidden px-1">
              <form aria-labelledby={id + "-title"} aria-busy={open && busy}
                onSubmit={e => submit(e, type)}
                className="@container grid border border-t-0 border-[#b79c64]/60 bg-[#fffdf8] p-4 shadow-[inset_0_2px_5px_#30382408] sm:p-5">
                {open && done && <FormThanks lang={lang}
                  message={t("We’ve received your message. Our team will review it and follow up if needed.", "Таны зурвасыг хүлээн авлаа. Манай баг танилцаад шаардлагатай бол тантай холбогдоно.")}
                  onAnother={() => {
                    setDone(false);
                    requestAnimationFrame(() => document.getElementById(id)?.querySelector("input")?.focus());
                  }} />}
                {/* Retain the measured height while the confirmation replaces the fields. */}
                <div className={`col-start-1 row-start-1 min-w-0 space-y-4 ${open && done ? "invisible" : ""}`}>
                <p className="text-sm leading-5 text-[#505a44]">{category.description}</p>
                {open && error && <p role="alert" className="text-sm text-[#803e31]">{error}</p>}
                <fieldset disabled={!open || busy} className="grid grid-cols-2 gap-x-3 gap-y-3 text-sm font-medium">
                  {contactFields.map(({ name, ...props }) => (
                    <label key={name} className={name === "email" || name === "phone" ? "col-span-2 @[26rem]:col-span-1" : ""}>
                      {label(name)}
                      <input {...props} name={name} required className={input} value={details[name]}
                        onChange={e => setDetails({ ...details, [name]: e.target.value })} />
                    </label>
                  ))}
                  {fields[type].slice(0, -1).map(name => (
                    <label key={name} className={type === "GENERAL" ? "col-span-2" : "col-span-2 @[26rem]:col-span-1"}>
                      {name === "interest" ? t("What interests you?", "Та юуг сонирхож байна вэ?") : label(name)}
                      <input required name={name} className={input} />
                    </label>
                  ))}
                  <label className="col-span-2">
                    {category.message}
                    <textarea required name={messageField} rows={3} className={input + " resize-y"} />
                  </label>
                </fieldset>
                <button type="submit" disabled={!open || busy} className="inline-flex min-h-10 items-center justify-center gap-3 bg-[#303824] px-5 py-2 text-sm font-semibold text-[#fffaf0] transition-colors hover:bg-[#435035] disabled:cursor-wait disabled:opacity-60">
                  {busy ? <LoaderCircle size={15} className="motion-safe:animate-spin" aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
                  <RequestLabel busy={busy} pending={t("Sending…", "Илгээж байна…")} idle={t("Send message", "Зурвас илгээх")} />
                </button>
                </div>
              </form>
            </div>
          </div>
        </div>;
      })}
    </div>
  </>;
}
