import type { Lang } from "../../../context/language";

const statuses: Record<string, readonly [string, string]> = {
  STARTED: ["Started", "Эхэлсэн"], SUCCESS: ["Succeeded", "Амжилттай"], FAILED: ["Failed", "Амжилтгүй"], CANCELLED: ["Cancelled", "Цуцалсан"],
  COULD_NOT_START: ["Could not start", "Эхлүүлж чадсангүй"], PAYMENT_RECIEVED: ["Payment received", "Төлбөр хүлээн авсан"],
};
export const activityTypes: Record<string, readonly [string, string]> = {
  ACCOUNT_VERIFICATION: ["Account verification", "Бүртгэл баталгаажуулалт"],
  EMAIL_CHANGE: ["Email change", "И-мэйл өөрчлөлт"],
  PASSWORD_CHANGE: ["Password change", "Нууц үг өөрчлөлт"],
  NAME_CHANGE: ["Name change", "Нэр өөрчлөлт"],
  INITIATIVE_EDIT: ["Initiative edit", "Санаачилга засах"],
  INITIATIVE_CREATE: ["Initiative creation", "Санаачилга үүсгэх"],
  REGISTRATION: ["Registration", "Бүртгэл"],
  EDIT_REGISTRATION: ["Registration edit", "Бүртгэл засах"],
  DONATION: ["Donation", "Хандив"], LOGIN: ["Sign in", "Нэвтрэх"],
  LOGOUT: ["Sign out", "Гарах"], SIGNUP: ["Sign up", "Бүртгүүлэх"],
};
const readable = (value: string) => value.toLowerCase().replaceAll("_", " ").replace(/^./, char => char.toUpperCase());
export function activityStatus(value: string, lang: Lang) { return statuses[value]?.[lang === "mn" ? 1 : 0] ?? readable(value); }
export function activityType(value: string, lang: Lang) { return activityTypes[value]?.[lang === "mn" ? 1 : 0] ?? readable(value); }
export function activityStatusClass(value: string) {
  if (value === "SUCCESS" || value === "PAYMENT_RECIEVED") return "bg-[#e7eddc] text-[#3b5128]";
  if (value === "FAILED") return "bg-[#f8eae4] text-[#984c39]";
  if (["STARTED", "COULD_NOT_START", "CANCELLED"].includes(value)) return "bg-[#faf0ca] text-[#785c14]";
  return "bg-[#eeeae0] text-[#667056]";
}
