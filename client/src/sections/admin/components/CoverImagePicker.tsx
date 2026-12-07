import { useCallback, useEffect, useRef, useState } from "react";
import type { Initiative } from "../../initiatives/contracts";
import { COVER_TYPES, coverFileError, initiativeCoverUrl } from "../../initiatives/images";
import InitiativeImage from "../../../components/media/InitiativeImage";
import type { Lang } from "../../../context/language";
import { secondaryClass, tr } from "../model/adminUi";

export default function CoverImagePicker({ item, file, onSelect, onPreparing, onValidationError, lang, alt }: {
  item?: Initiative; file: File | null; onSelect: (file: File | null) => void; onPreparing: (preparing: boolean) => void; onValidationError: (message: string) => void; lang: Lang; alt: string;
}) {
  const [preview, setPreview] = useState<string>();
  const [error, setError] = useState<"type" | "size" | "decode" | null>(null);
  const objectUrl = useRef<string | undefined>(undefined);
  const pendingUrl = useRef<string | undefined>(undefined);
  const selection = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const t = (en: string, mn: string) => tr(lang, en, mn);
  const releasePreviews = useCallback(() => {
    selection.current++;
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    if (pendingUrl.current) URL.revokeObjectURL(pendingUrl.current);
  }, []);
  useEffect(() => releasePreviews, [releasePreviews]);
  async function select(next: File | null) {
    const problem = next ? coverFileError(next) : null;
    setError(problem);
    if (input.current) input.current.value = "";
    if (problem) {
      onValidationError(problem === "type" ? t("Select a JPEG, PNG or WebP image.", "JPEG, PNG эсвэл WebP зураг сонгоно уу.") : t("Select a nonempty image no larger than 5 MiB.", "Хоосон биш, 5 MiB-аас хэтрэхгүй зураг сонгоно уу."));
      return;
    }
    const version = ++selection.current;
    let candidate: string | undefined;
    if (next) {
      onPreparing(true);
      try {
        candidate = URL.createObjectURL(next);
        pendingUrl.current = candidate;
        const image = new Image();
        image.src = candidate;
        await image.decode();
        if (version !== selection.current) { URL.revokeObjectURL(candidate); return; }
      } catch {
        if (candidate) URL.revokeObjectURL(candidate);
        if (version === selection.current) {
          setError("decode");
          onValidationError(t("This image could not be opened. Select a valid image.", "Энэ зургийг нээж чадсангүй. Зөв зураг сонгоно уу."));
        }
        return;
      } finally {
        if (version === selection.current) { pendingUrl.current = undefined; onPreparing(false); }
      }
    }
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    objectUrl.current = candidate;
    setPreview(objectUrl.current);
    onSelect(next);
  }
  return <div className="space-y-3">
    <label className="block text-sm font-medium">
      {t("Choose a cover image", "Нүүр зураг сонгох")}
      <input ref={input} type="file" accept={COVER_TYPES.join(",")} onChange={e => { if (e.target.files?.[0]) void select(e.target.files[0]); }}
        className="mt-2 block min-h-11 w-full min-w-0 rounded-lg border border-[#303824]/20 bg-white p-2 text-sm file:mr-3 file:cursor-pointer file:rounded file:border-0 file:bg-[#eee8da] file:px-3 file:py-2 file:text-[#303824]" />
    </label>
    <p className="text-xs leading-5 text-[#667056]">{t("JPEG, PNG or WebP · up to 5 MiB. The image uploads only when you save.", "JPEG, PNG эсвэл WebP · 5 MiB хүртэл. Хадгалах үед зураг илгээгдэнэ.")}</p>
    {error && <p role="alert" className="text-sm text-[#8b4a42]">{error === "type" ? t("Select a JPEG, PNG or WebP image. Your previous selection is unchanged.", "JPEG, PNG эсвэл WebP зураг сонгоно уу. Өмнөх сонголт хэвээр байна.") : error === "decode" ? t("This image could not be opened. Select a valid image; your previous selection is unchanged.", "Энэ зургийг нээж чадсангүй. Зөв зураг сонгоно уу; өмнөх сонголт хэвээр байна.") : t("Select a nonempty image no larger than 5 MiB. Your previous selection is unchanged.", "Хоосон биш, 5 MiB-аас хэтрэхгүй зураг сонгоно уу. Өмнөх сонголт хэвээр байна.")}</p>}
    {<div className="max-w-sm space-y-2">
      <div className="aspect-video overflow-hidden bg-[#e7e1d3]">
        <InitiativeImage src={preview || initiativeCoverUrl(item?.coverImage)} lang={lang} alt={alt}
          width={640} height={360} className="h-full w-full object-cover" />
      </div>
      <p className="break-words text-xs text-[#667056]">{file ? file.name : item?.coverImage ? t("Current cover image", "Одоогийн нүүр зураг") : t("No cover image selected", "Нүүр зураг сонгоогүй")}</p>
    </div>}
    {file && <button type="button" className={secondaryClass} onClick={() => void select(null)}>{t("Discard selected image", "Сонгосон зургийг болих")}</button>}
  </div>;
}
