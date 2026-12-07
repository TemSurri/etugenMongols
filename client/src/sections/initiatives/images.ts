import { api } from "../../api/client";
import { INITIATIVES_CHANGED } from "./api";
import type { Initiative } from "./contracts";
import type { Lang } from "../../context/language";
import { initiativeTitle } from "./format";

export const MAX_COVER_BYTES = 5 * 1024 * 1024;
export const COVER_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function initiativeCoverUrl(id: string | null | undefined): string | undefined {
  return id && uuid.test(id) ? api.getUri({ url: `/images/${encodeURIComponent(id)}` }) : undefined;
}

export function initiativeCoverAlt(item: Initiative, lang: Lang) {
  return (lang === "mn" ? item.coverImageAltMn : item.coverImageAltEn)?.trim() || initiativeTitle(item, lang);
}

export function coverFileError(file: Pick<File, "size" | "type">): "type" | "size" | null {
  if (!COVER_TYPES.some(type => type === file.type)) return "type";
  if (file.size === 0 || file.size > MAX_COVER_BYTES) return "size";
  return null;
}

export function readCoverBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (coverFileError(file)) { reject(new Error("Invalid cover file")); return; }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected image"));
    reader.onabort = () => reject(new Error("Image reading was interrupted"));
    reader.onload = () => {
      const result = reader.result;
      const comma = typeof result === "string" ? result.indexOf(",") : -1;
      if (typeof result !== "string" || comma < 0) reject(new Error("Invalid image encoding"));
      else resolve(result.slice(comma + 1));
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadInitiativeCover(initiativeId: string, blob: string, contentType: string) {
  // The server returns an empty 200, not an image DTO or an image ID.
  await api.post<void>("/images", { initiativeId, blob, contentType });
  window.dispatchEvent(new Event(INITIATIVES_CHANGED));
}
