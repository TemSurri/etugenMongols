import axios from "axios";
import type { Lang } from "../../../context/language";

export const inputClass = "w-full min-h-11 min-w-0 rounded-lg border border-[#27301d]/20 bg-white px-3 py-2.5 text-sm text-[#27301d] focus:border-[#9a7b26] disabled:opacity-60";
export const buttonClass = "workspace-button";
export const secondaryClass = "workspace-button-secondary";
export const panelClass = "workspace-panel p-5 sm:p-7";
export const tr = (lang: Lang, en: string, mn: string) => lang === "mn" ? mn : en;

export function requestError(error: unknown, lang: Lang) {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    if (status === 401) return tr(lang, "Your session has expired. Sign in again before saving.", "Таны нэвтрэх хугацаа дууссан. Дахин нэвтэрнэ үү.");
    if (status === 403) return tr(lang, "This action was not permitted. Refresh your session and check your access.", "Энэ үйлдлийг хийх эрхгүй байна. Нэвтрэх эрхээ шалгана уу.");
    if (status === 400) return tr(lang, "Please check the information and try again.", "Мэдээллээ шалгаад дахин оролдоно уу.");
    if (status === 404) return tr(lang, "This record is no longer available. Refresh the list.", "Энэ бүртгэл олдсонгүй. Жагсаалтыг шинэчилнэ үү.");
    if (status === 409) return tr(lang, "The information conflicts with an existing record. Refresh and check your changes.", "Мэдээлэл өмнөх бүртгэлтэй зөрчилдөж байна. Шалгана уу.");
  }
  return tr(lang, "We could not confirm the request. Your entries are preserved. Refresh the list before trying again.", "Хүсэлтийг баталгаажуулж чадсангүй. Мэдээлэл хадгалагдсан. Дахин оролдохын өмнө жагсаалтыг шинэчилнэ үү.");
}
