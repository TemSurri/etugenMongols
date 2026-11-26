import { DropdownChevron } from "../../../components/DropdownChevron";
import { useId, useRef, useState, type FormEvent } from "react";
import type { Lang } from "../../../context/language";
import type { Initiative } from "../../initiatives/contracts";
import { createInitiative, updateInitiative } from "../../initiatives/api";
import { createInitiativeBody, initiativeChanges, initiativeForm, type InitiativeForm } from "../model/initiativeEditor";
import { AdminDialog, Field, Notice } from "./AdminUi";
import { buttonClass, inputClass, requestError, secondaryClass, tr } from "../model/adminUi";

export default function InitiativeEditor({ item, lang, onClose, onSaved }: { item?: Initiative; lang: Lang; onClose: () => void; onSaved: (item: Initiative) => void }) {
  const [form, setForm] = useState(() => initiativeForm(item));
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const formId = useId();
  const [error, setError] = useState("");
  const set = <K extends keyof InitiativeForm>(key: K, value: InitiativeForm[K]) => setForm(current => ({ ...current, [key]: value }));
  const t = (en: string, mn: string) => tr(lang, en, mn);
  const textField = (key: "titleEn" | "titleMn" | "location" | "coverImage" | "coverImageAltEn" | "coverImageAltMn", label: string) => <Field label={label}>

    <input className={inputClass} value={form[key]} onChange={e => set(key, e.target.value)} />

  </Field>;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (lock.current) return;
    setError("");
    if (form.dates.some(date => !date) || new Set(form.dates).size !== form.dates.length) {
      setError(t("Choose a different date for each session, or remove empty rows.", "Өдөр бүрийг давхардуулахгүй сонгох эсвэл хоосон мөрийг устгана уу.")); return;
    }
    if (form.startTime && form.endTime && form.endTime <= form.startTime) {
      setError(t("The end time must be later than the start time.", "Дуусах цаг эхлэх цагаас хойш байх ёстой.")); return;
    }
    if (item?.published && (!form.titleEn.trim() || !form.titleMn.trim() || !form.descriptionEn.trim() || !form.descriptionMn.trim() || !form.location.trim() || !form.startTime || !form.endTime || !form.dates.length)) {
      setError(t("Published initiatives need both titles and descriptions, location, dates, and session times. Unpublish first to save an incomplete draft.", "Нийтэлсэн санаачилгад хоёр хэлний гарчиг, тайлбар, байршил, өдөр, цаг шаардлагатай. Дутуу ноорог хадгалах бол эхлээд нийтлэлээс буулгана уу.")); return;
    }
    const body = createInitiativeBody(form);
    if ((body.registrationCost !== null && (!Number.isSafeInteger(body.registrationCost) || body.registrationCost < 0)) || (body.availableSpots !== null && (!Number.isSafeInteger(body.availableSpots) || body.availableSpots < 0))) {
      setError(t("Enter a valid nonnegative cost and whole number of spots.", "Үнэ болон суудлын тоог зөв оруулна уу.")); return;
    }
    lock.current = true; setBusy(true);
    try {
      if (item) {
        const changes = initiativeChanges(item, form);
        onSaved(changes.length ? await updateInitiative(item.id, changes) : item);
      } else onSaved(await createInitiative(body));
    } catch (err) { setError(requestError(err, lang)); }
    finally { lock.current = false; setBusy(false); }
  }

  return <AdminDialog title={item ? t("Edit initiative", "Санаачилгыг засах") : t("Create initiative", "Санаачилга үүсгэх")} lang={lang} busy={busy} onClose={onClose} actions={
      <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">

        <button type="button" className={secondaryClass} disabled={busy} onClick={onClose}>

          {t("Cancel", "Болих")}

        </button>

        <button type="submit" form={formId} className={buttonClass} disabled={busy}>

          {busy ? t("Saving…", "Хадгалж байна…") : item ? t("Save changes", "Өөрчлөлтийг хадгалах") : t("Create draft", "Ноорог үүсгэх")}

        </button>

      </div>
  }>

    <form id={formId} onSubmit={submit} className="space-y-6">

      <p className="text-sm leading-6 text-[#667056]">

        {item ? t("Save all changes together. Slug and type cannot be changed.", "Өөрчлөлтүүдийг хамт хадгална. Хаяг болон төрлийг өөрчлөх боломжгүй.") : t("Start with a slug and a type. Add the remaining details before publishing.", "Хаяг болон төрлийг сонгоно уу. Нийтлэхээс өмнө бусад мэдээллийг нэмнэ үү.")}

      </p>

      {error && <Notice error>

        {error}

      </Notice>}

      <fieldset disabled={busy} className="space-y-6 disabled:opacity-70">

        <div className="grid gap-4 sm:grid-cols-2">

          <Field label={t("Type", "Төрөл")}>

            <select className={inputClass} value={form.type} disabled={!!item} onChange={e => set("type", e.target.value as InitiativeForm["type"])}>

              <option value="EVENT">

                {t("Event", "Арга хэмжээ")}

              </option>

              <option value="PROGRAM">

                {t("Program", "Хөтөлбөр")}

              </option>

            </select>

          </Field>

          <Field label={t("Slug · URL name", "Хаягийн нэр")}>

            <input required pattern=".*\S.*" className={inputClass} value={form.slug} disabled={!!item} onChange={e => set("slug", e.target.value)} placeholder="summer-gathering" />

          </Field>

        </div>

        <section className="space-y-4 border-t border-[#303824]/10 pt-5">

          <h3 className="font-semibold">

            {t("Bilingual content", "Хоёр хэлний мэдээлэл")}

          </h3>

          <div className="grid gap-4 sm:grid-cols-2">

            {textField("titleEn", "Title · English")}

            {textField("titleMn", "Гарчиг · Монгол")}

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {(["descriptionEn", "descriptionMn"] as const).map((key, index) => <Field key={key} label={index ? "Тайлбар · Монгол" : "Description · English"}>

              <textarea className={inputClass} rows={5} value={form[key]} onChange={e => set(key, e.target.value)} />

            </Field>)}

          </div>

        </section>

        <section className="space-y-4 border-t border-[#303824]/10 pt-5">

          <h3 className="font-semibold">

            {t("Schedule & location", "Хуваарь ба байршил")}

          </h3>

          <p className="text-xs text-[#667056]">

            {t("Session hours apply to every date, in the venue’s local time.", "Сонгосон өдрүүдэд ижил цагийн хуваарь үйлчилнэ. Байршлын орон нутгийн цагаар.")}

          </p>

          <div className="grid gap-3 sm:grid-cols-2">

            {form.dates.map((date, index) => <div className="flex items-end gap-2" key={index}>

              <div className="min-w-0 flex-1">

                <Field label={`${t("Date", "Өдөр")} ${index + 1}`}>

                  <input aria-label={`${t("Date", "Өдөр")} ${index + 1}`} className={inputClass} type="date" required value={date} onChange={e => set("dates", form.dates.map((v, i) => i === index ? e.target.value : v))} />

                </Field>

              </div>

              <button type="button" className={secondaryClass} aria-label={`${t("Remove date", "Өдрийг устгах")} ${index + 1}`} onClick={() => set("dates", form.dates.filter((_, i) => i !== index))}>×</button>

            </div>)}

          </div>

          <button type="button" className={secondaryClass} onClick={() => set("dates", [...form.dates, ""])}>+ {t("Add date", "Өдөр нэмэх")}</button>

          <div className="grid gap-4 sm:grid-cols-2">

            <Field label={t("Start time", "Эхлэх цаг")}>

              <input className={inputClass} type="time" step="1" value={form.startTime} onChange={e => set("startTime", e.target.value)} />

            </Field>

            <Field label={t("End time", "Дуусах цаг")}>

              <input className={inputClass} type="time" step="1" value={form.endTime} onChange={e => set("endTime", e.target.value)} />

            </Field>

          </div>

          {textField("location", t("Location", "Байршил"))}

        </section>

        <section className="space-y-4 border-t border-[#303824]/10 pt-5">

          <h3 className="font-semibold">

            {t("Registration settings", "Бүртгэлийн тохиргоо")}

          </h3>

          <label className="flex items-center gap-3 text-sm">

            <input type="checkbox" className="h-4 w-4 accent-[#303824]" checked={form.registerable} onChange={e => set("registerable", e.target.checked)} />

            {t("Registration enabled", "Бүртгэл нээлттэй")}

          </label>

          <p className="text-xs text-[#667056]">

            {t("Public self-registration is not available yet. Administrators can manage registrations manually.", "Олон нийтийн цахим бүртгэл хараахан нээгдээгүй. Админ бүртгэлийг гараар удирдах боломжтой.")}

          </p>

          <div className="grid gap-4 sm:grid-cols-2">

            <Field label={t("Cost · CAD (blank if unspecified)", "Үнэ · CAD (тодорхойгүй бол хоосон)")}>

              <input className={inputClass} type="number" min="0" step="0.01" value={form.cost} onChange={e => set("cost", e.target.value)} />

            </Field>

            <Field label={t("Available spots (optional)", "Сул суудал (заавал биш)")}>

              <input className={inputClass} type="number" min="0" step="1" value={form.spots} onChange={e => set("spots", e.target.value)} />

            </Field>

          </div>

        </section>

        <details className="group rounded-xl border border-[#303824]/10 p-4" data-section="cover">

          <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold">

            {t("Cover image", "Нүүр зураг")}

            <DropdownChevron className="group-open:rotate-180" />
          </summary>
          <div className="workspace-detail mt-4 space-y-4">

            {textField("coverImage", t("Image URL or site path", "Зургийн холбоос эсвэл зам"))}

            <div className="grid gap-4 sm:grid-cols-2">

              {textField("coverImageAltEn", "Image description · English")}

              {textField("coverImageAltMn", "Зургийн тайлбар · Монгол")}

            </div>

          </div>
        </details>

      </fieldset>

    </form>

  </AdminDialog>;
}
