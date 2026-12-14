import { RequestLabel } from "../../../components/RequestLabel";
import { useFormFeedback } from "../../../components/workspace/useFormFeedback";
import { MultiDateCalendar } from "./MultiDateCalendar";
import { DropdownChevron } from "../../../components/DropdownChevron";
import { useId, useRef, useState, type FormEvent } from "react";
import type { Lang } from "../../../context/language";
import type { Initiative } from "../../initiatives/contracts";
import { createInitiativeBody, initiativeForm, type InitiativeForm } from "../model/initiativeEditor";
import { saveInitiativeWithCover, type SaveCheckpoint, type SaveStage } from "../model/saveInitiativeWithCover";
import CoverImagePicker from "./CoverImagePicker";
import { AdminDialog, Field } from "./AdminUi";
import { buttonClass, inputClass, requestError, secondaryClass, tr } from "../model/adminUi";

export default function InitiativeEditor({ item, lang, onClose, onSaved, onPersisted }: { item?: Initiative; lang: Lang; onClose: () => void; onSaved: (item: Initiative) => void; onPersisted: (item: Initiative) => void }) {
  const [form, setForm] = useState(() => initiativeForm(item));
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const checkpoint = useRef<SaveCheckpoint>({ saved: item });
  const [savedItem, setSavedItem] = useState(item);
  const [file, setFile] = useState<File | null>(null);
  const [imagePreparing, setImagePreparing] = useState(false);
  const [stage, setStage] = useState<SaveStage>("details");
  const stageRef = useRef<SaveStage>("details");
  const [partiallySaved, setPartiallySaved] = useState(false);
  const formId = useId();
  const feedback = useFormFeedback();
  const setError = feedback.fail;
  const set = <K extends keyof InitiativeForm>(key: K, value: InitiativeForm[K]) => setForm(current => ({ ...current, [key]: value }));
  const t = (en: string, mn: string) => tr(lang, en, mn);
  const textField = (key: "titleEn" | "titleMn" | "location" | "coverImageAltEn" | "coverImageAltMn", label: string) => <Field label={label}>

    <input name={key} required={Boolean(savedItem?.published && ["titleEn", "titleMn", "location"].includes(key))} className={inputClass} value={form[key]} onChange={e => set(key, e.target.value)} />

  </Field>;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (lock.current || imagePreparing) return;
    feedback.clear();
    if (!feedback.validate()) return;
    if (form.dates.some(date => !date) || new Set(form.dates).size !== form.dates.length) {
      setError(t("Choose a different date for each session, or remove empty rows.", "Өдөр бүрийг давхардуулахгүй сонгох эсвэл хоосон мөрийг устгана уу."), '[data-field="dates"]'); return;
    }
    if (form.startTime && form.endTime && form.endTime <= form.startTime) {
      setError(t("The end time must be later than the start time.", "Дуусах цаг эхлэх цагаас хойш байх ёстой."), '[name="endTime"]'); return;
    }
    if (savedItem?.published && (!form.titleEn.trim() || !form.titleMn.trim() || !form.descriptionEn.trim() || !form.descriptionMn.trim() || !form.location.trim() || !form.startTime || !form.endTime || !form.dates.length)) {
      setError(t("Published initiatives need both titles and descriptions, location, dates, and session times. Unpublish first to save an incomplete draft.", "Нийтэлсэн санаачилгад хоёр хэлний гарчиг, тайлбар, байршил, өдөр, цаг шаардлагатай. Дутуу ноорог хадгалах бол эхлээд нийтлэлээс буулгана уу."), !form.dates.length ? '[data-field="dates"]' : '[name="' + (["titleEn", "titleMn", "descriptionEn", "descriptionMn", "location"] as const).find(key => !form[key].trim()) + '"]'); return;
    }
    const body = createInitiativeBody(form);
    if ((body.registrationCost !== null && (!Number.isSafeInteger(body.registrationCost) || body.registrationCost < 0)) || (body.availableSpots !== null && (!Number.isSafeInteger(body.availableSpots) || body.availableSpots < 0))) {
      setError(t("Enter a valid nonnegative cost and whole number of spots.", "Үнэ болон суудлын тоог зөв оруулна уу.")); return;
    }
    lock.current = true; setBusy(true);
    try {
      const saved = await saveInitiativeWithCover(form, file, checkpoint.current, next => {
        checkpoint.current = next;
        if (next.saved) { setSavedItem(next.saved); onPersisted(next.saved); }
      }, next => { stageRef.current = next; setStage(next); });
      onSaved(saved);
    } catch (err) {
      const imageStage = stageRef.current === "uploading" || stageRef.current === "refreshing";
      setPartiallySaved(previous => previous || Boolean(checkpoint.current.saved && imageStage));
      const prefix = stageRef.current === "refreshing"
        ? t("Your details and image were saved, but we couldn’t load the updated cover. Save again to retry the lookup without uploading again. ", "Мэдээлэл болон зураг хадгалагдсан ч шинэ нүүр зургийг татаж чадсангүй. Хадгалах товчоор дахин татна; зургийг давтан илгээхгүй. ")
        : stageRef.current === "uploading"
          ? t("Your initiative details were saved, but we couldn’t confirm the image upload. Save again to retry for this same initiative. ", "Санаачилгын мэдээлэл хадгалагдсан ч зураг илгээснийг баталгаажуулж чадсангүй. Хадгалах товчоор энэ санаачилгад дахин оролдоно уу. ")
          : stageRef.current === "reading" ? t("We couldn’t read the image. Select it again before saving. ", "Зургийг уншиж чадсангүй. Дахин сонгоод хадгална уу. ") : "";
      setError(prefix + requestError(err, lang));
    }
    finally { lock.current = false; setBusy(false); }
  }

  return <AdminDialog title={savedItem ? t("Edit initiative", "Санаачилгыг засах") : t("Create initiative", "Санаачилга үүсгэх")} lang={lang} busy={busy || imagePreparing} onClose={onClose} error={feedback.error} errorRef={feedback.errorRef} notice={partiallySaved ? t("Some changes are already saved. Cancel closes this form without undoing those changes.", "Зарим өөрчлөлт хадгалагдсан. Болих товч нь хадгалсан өөрчлөлтийг буцаахгүй.") : undefined} actions={
      <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">

        <button type="button" className={secondaryClass} disabled={busy || imagePreparing} onClick={onClose}>

          {t("Cancel", "Болих")}

        </button>

        <button type="submit" form={formId} className={buttonClass} disabled={busy || imagePreparing}>

          <RequestLabel busy={busy || imagePreparing} pending={imagePreparing ? t("Checking image…", "Зургийг шалгаж байна…") : stage === "uploading" ? t("Uploading image…", "Зураг илгээж байна…") : stage === "refreshing" ? t("Loading cover…", "Зураг татаж байна…") : t("Saving…", "Хадгалж байна…")} idle={savedItem ? t("Save changes", "Өөрчлөлтийг хадгалах") : t("Create draft", "Ноорог үүсгэх")} />

        </button>

      </div>
  }>

    <form ref={feedback.formRef} noValidate id={formId} onSubmit={submit} onInput={feedback.clear} className="space-y-6">

      <p className="text-sm leading-6 text-[#667056]">

        {savedItem ? t("Save details, then upload a selected cover image. Slug and type cannot be changed.", "Мэдээллийг хадгалаад сонгосон зургийг илгээнэ. Хаяг болон төрлийг өөрчлөх боломжгүй.") : t("Start with a slug and a type. Add the remaining details before publishing.", "Хаяг болон төрлийг сонгоно уу. Нийтлэхээс өмнө бусад мэдээллийг нэмнэ үү.")}

      </p>

      <fieldset disabled={busy || imagePreparing} className="space-y-6 disabled:opacity-70">

        <div className="grid gap-4 sm:grid-cols-2">

          <Field label={t("Type", "Төрөл")}>

            <select className={inputClass} value={form.type} disabled={!!savedItem} onChange={e => set("type", e.target.value as InitiativeForm["type"])}>

              <option value="EVENT">

                {t("Event", "Арга хэмжээ")}

              </option>

              <option value="PROGRAM">

                {t("Program", "Хөтөлбөр")}

              </option>

            </select>

          </Field>

          <Field label={t("Slug · URL name", "Хаягийн нэр")}>

            <input name="slug" required pattern=".*\S.*" className={inputClass} value={form.slug} disabled={!!savedItem} onChange={e => set("slug", e.target.value)} placeholder="summer-gathering" />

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

              <textarea name={key} required={savedItem?.published} className={inputClass} rows={5} value={form[key]} onChange={e => set(key, e.target.value)} />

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

          <MultiDateCalendar dates={form.dates} lang={lang} onChange={dates => { set("dates", dates); feedback.clear(); }} />

          <div className="grid gap-4 sm:grid-cols-2">

            <Field label={t("Start time", "Эхлэх цаг")}>

              <input name="startTime" required={savedItem?.published} className={inputClass} type="time" step="1" value={form.startTime} onChange={e => set("startTime", e.target.value)} />

            </Field>

            <Field label={t("End time", "Дуусах цаг")}>

              <input name="endTime" required={savedItem?.published} className={inputClass} type="time" step="1" value={form.endTime} onChange={e => set("endTime", e.target.value)} />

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

              <input name="cost" className={inputClass} type="number" min="0" step="0.01" value={form.cost} onChange={e => set("cost", e.target.value)} />

            </Field>

            <Field label={t("Available spots (optional)", "Сул суудал (заавал биш)")}>

              <input name="spots" className={inputClass} type="number" min="0" step="1" value={form.spots} onChange={e => set("spots", e.target.value)} />

            </Field>

          </div>

        </section>

        <details className="group rounded-xl border border-[#303824]/10 p-4" data-section="cover">

          <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold">

            {t("Cover image", "Нүүр зураг")}

            <DropdownChevron className="group-open:rotate-180" />
          </summary>
          <div className="workspace-detail mt-4 space-y-4">

            <CoverImagePicker item={savedItem} file={file} onSelect={value => { setFile(value); feedback.clear(); }} onPreparing={setImagePreparing} onValidationError={message => feedback.fail(message, 'input[type="file"]')} lang={lang} alt={(lang === "mn" ? form.coverImageAltMn : form.coverImageAltEn) || (lang === "mn" ? form.titleMn : form.titleEn)} />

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
