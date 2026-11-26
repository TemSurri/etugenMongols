import type { Lang } from "../../../context/language";

const actionNames: Record<string, readonly [string, string]> = {
  EMAIL_CHANGE: ["Email change", "И-мэйл өөрчлөх"], NAME_CHANGE: ["Name change", "Нэр өөрчлөх"],
  PASSWORD_CHANGE: ["Password change", "Нууц үг өөрчлөх"], ACCOUNT_VERIFICATION: ["Account verification", "Бүртгэл баталгаажуулах"],
  LOGIN: ["Sign-in", "Нэвтрэх"], DONATION: ["Donation", "Хандив"], REGISTRATION: ["Registration", "Бүртгэл"],
  INITIATIVE_CREATE: ["Initiative creation", "Санаачилга үүсгэх"], INITIATIVE_EDIT: ["Initiative update", "Санаачилга засах"],
  EDIT_REGISTRATION: ["Registration update", "Бүртгэл засах"],
};
const statuses: Record<string, readonly [string, string]> = {
  STARTED: ["Started", "Эхэлсэн"], SUCCESS: ["Completed", "Дууссан"], FAILED: ["Unsuccessful", "Амжилтгүй"], CANCELLED: ["Cancelled", "Цуцалсан"],
};
const readable = (value: string) => value.toLowerCase().replaceAll("_", " ").replace(/^./, char => char.toUpperCase());
export function activityLabel(value: string, lang: Lang) { return actionNames[value]?.[lang === "mn" ? 1 : 0] ?? readable(value); }
export function activityStatus(value: string, lang: Lang) { return statuses[value]?.[lang === "mn" ? 1 : 0] ?? readable(value); }
