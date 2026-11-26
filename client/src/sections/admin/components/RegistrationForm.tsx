import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Lang } from "../../../context/language";
import { createRegistration, updateRegistration } from "../../registrations/api";
import type { Participant, Registration } from "../../registrations/contracts";
import { Field, Notice } from "./AdminUi";
import { buttonClass, inputClass, requestError, secondaryClass, tr } from "../model/adminUi";

export default function RegistrationForm({ initiativeId, registration, lang, onSaved, onCancel, onBusy }: { initiativeId: string; registration?: Registration; lang: Lang; onSaved: (value: Registration) => void; onCancel: () => void; onBusy: (busy: boolean) => void }) {
  const t = (en: string, mn: string) => tr(lang, en, mn);
  const [payee, setPayee] = useState({ firstName: "", lastName: "", email: "", userId: "" });
  const [people, setPeople] = useState(() => (registration?.registrants ?? [{ firstName: "", lastName: "", email: "" }]).map(p => ({ ...p, key: crypto.randomUUID() })));
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    formRef.current?.scrollIntoView({ block: "nearest" });
    formRef.current?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  }, []);
  async function save(e: FormEvent) {
    e.preventDefault();
    if (lock.current) return;
    if (!people.length || people.some(p => !p.firstName.trim() || !p.lastName.trim()) || (!registration && (!payee.firstName.trim() || !payee.lastName.trim()))) {
      setError(t("Add at least one participant and complete the names.", "Дор хаяж нэг оролцогч нэмээд нэрийг бөглөнө үү.")); return;
    }
    const payeeId = payee.userId.trim() ? Number(payee.userId) : null;
    if (payeeId !== null && (!Number.isSafeInteger(payeeId) || payeeId <= 0)) {
      setError(t("Enter a valid account ID or leave it blank.", "Бүртгэлийн ID-г зөв оруулах эсвэл хоосон үлдээнэ үү.")); return;
    }
    const registrants: Participant[] = people.map(p => ({ firstName: p.firstName.trim(), lastName: p.lastName.trim(), email: p.email?.trim() || null }));
    lock.current = true; setBusy(true); onBusy(true); setError("");
    try {
      const result = registration
        ? await updateRegistration(registration.id, { type: "UPDATE_REGISTRANTS", newRegistrantList: registrants })
        : await createRegistration({ initiativeId, payeeId, payeeFName: payee.firstName.trim(), payeeLName: payee.lastName.trim(), payeeEmail: payee.email.trim(), registrants });
      onSaved(result);
    } catch (err) { setError(requestError(err, lang)); }
    finally { lock.current = false; setBusy(false); onBusy(false); }
  }
  return <form ref={formRef} onSubmit={save} className="space-y-5 rounded-xl border border-[#9a7b26]/25 bg-[#f8f3e8] p-4 sm:p-6">

    <h3 className="text-lg font-semibold">
      {registration ? t("Edit participants", "Оролцогчдыг засах") : t("New registration", "Шинэ бүртгэл")}
    </h3>

    {error && <Notice error>
      {error}
    </Notice>}

    <fieldset disabled={busy} className="space-y-5">

      {!registration && <section className="space-y-3">
        <h4 className="text-sm font-semibold">
          {t("Payee", "Төлбөр төлөгч")}
        </h4>
        <div className="grid gap-3 sm:grid-cols-2">

          <Field label={t("First name", "Нэр")}>
            <input className={inputClass} required value={payee.firstName} onChange={e => setPayee({ ...payee, firstName: e.target.value })} />
          </Field>

          <Field label={t("Last name", "Овог")}>
            <input className={inputClass} required value={payee.lastName} onChange={e => setPayee({ ...payee, lastName: e.target.value })} />
          </Field>

          <Field label={t("Email", "И-мэйл")}>
            <input type="email" className={inputClass} required value={payee.email} onChange={e => setPayee({ ...payee, email: e.target.value })} />
          </Field>

          <Field label={t("Account ID (optional)", "Бүртгэлийн ID (заавал биш)")}>
            <input type="number" min="1" step="1" className={inputClass} value={payee.userId} onChange={e => setPayee({ ...payee, userId: e.target.value })} />
          </Field>

        </div>
        <p className="text-xs text-[#667056]">
          {t("Leave the account ID blank for a guest. The payee is only attending if included below.", "Зочны бүртгэлийн ID-г хоосон үлдээнэ. Төлбөр төлөгч оролцох бол доорх жагсаалтад нэмнэ үү.")}
        </p>
      </section>}

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold">{t("Participants", "Оролцогчид")} · {people.length}</h4>
          {!registration && <button className={secondaryClass} type="button" disabled={!payee.firstName.trim() || !payee.lastName.trim()} onClick={() => {
            const person = { firstName: payee.firstName, lastName: payee.lastName, email: payee.email, key: crypto.randomUUID() };
            setPeople(current => current.length === 1 && !current[0].firstName && !current[0].lastName && !current[0].email ? [person] : [...current, person]);
          }}>
            {t("Add payee as participant", "Төлбөр төлөгчийг оролцогчоор нэмэх")}
          </button>}
        </div>

        {people.map((person, index) => <div key={person.key} className="space-y-3 rounded-xl border border-[#303824]/10 bg-white p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold text-[#9a7b26]">{t("Participant", "Оролцогч")} {index + 1}</p>
            <button type="button" className="text-xs text-[#8b4a42] underline disabled:opacity-40" disabled={people.length === 1} onClick={() => setPeople(current => current.filter(p => p.key !== person.key))}>
              {t("Remove", "Устгах")}
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {(["firstName", "lastName", "email"] as const).map(field => <Field key={field} label={field === "firstName" ? t("First name", "Нэр") : field === "lastName" ? t("Last name", "Овог") : t("Email (optional)", "И-мэйл (заавал биш)")}>
              <input className={inputClass} type={field === "email" ? "email" : "text"} required={field !== "email"} value={person[field] ?? ""} onChange={e => setPeople(current => current.map(p => p.key === person.key ? { ...p, [field]: e.target.value } : p))} />
            </Field>)}
          </div>
        </div>)}

        <button type="button" className={secondaryClass} onClick={() => setPeople(current => [...current, { key: crypto.randomUUID(), firstName: "", lastName: "", email: "" }])}>+ {t("Add participant", "Оролцогч нэмэх")}</button>

      </section>

    </fieldset>

    <div className="flex flex-wrap justify-end gap-3">
      <button className={secondaryClass} type="button" disabled={busy} onClick={onCancel}>
        {t("Cancel", "Болих")}
      </button>
      <button className={buttonClass} disabled={busy}>
        {busy ? t("Saving…", "Хадгалж байна…") : registration ? t("Save participants", "Оролцогчдыг хадгалах") : t("Create registration", "Бүртгэл үүсгэх")}
      </button>
    </div>

  </form>;
}
