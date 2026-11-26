export type InitiativeType = "EVENT" | "PROGRAM";

export type Initiative = {
  id: string;
  slug: string;
  type: InitiativeType;
  titleEn: string | null;
  titleMn: string | null;
  descriptionEn: string | null;
  descriptionMn: string | null;
  startTime: string | null;
  endTime: string | null;
  dates: string[];
  location: string | null;
  published: boolean;
  registerable: boolean;
  registrationCost: number | null;
  availableSpots: number | null;
  coverImage: string | null;
  coverImageAltEn: string | null;
  coverImageAltMn: string | null;
};

export type CreateInitiativeRequest = Omit<Initiative, "id" | "published" | "startTime" | "endTime" | "dates"> & {
  startsAt: string | null;
  endsAt: string | null;
  dateList: string[];
};

export type InitiativeUpdate =
  | { category: "TITLE_EN" | "TITLE_MN" | "DESCRIPTION_EN" | "DESCRIPTION_MN" | "LOCATION" | "COVER_IMAGE" | "COVER_IMAGE_ALT_EN" | "COVER_IMAGE_ALT_MN"; stringVal: string }
  | { category: "START_TIME" | "END_TIME"; timeVal: string | null }
  | { category: "DATES"; datesVal: string[] }
  | { category: "PUBLISHED" | "REGISTERABLE"; booleanVal: boolean }
  | { category: "REGISTRATION_COST"; longVal: number | null }
  | { category: "AVAILABLE_SPOTS"; integerVal: number | null };

export function isInitiative(value: unknown): value is Initiative {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return typeof v.id === "string" && typeof v.slug === "string" &&
    (v.type === "EVENT" || v.type === "PROGRAM") &&
    typeof v.published === "boolean" && typeof v.registerable === "boolean" &&
    ["titleEn", "titleMn", "descriptionEn", "descriptionMn", "location", "coverImage", "coverImageAltEn", "coverImageAltMn"]
      .every(key => v[key] === null || typeof v[key] === "string") &&
    ["startTime", "endTime"].every(key => v[key] === null || (typeof v[key] === "string" && /^\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/.test(v[key]))) &&
    Array.isArray(v.dates) && v.dates.every(date => typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) &&
    ["registrationCost", "availableSpots"].every(key => v[key] === null || (typeof v[key] === "number" && Number.isSafeInteger(v[key]) && v[key] >= 0));
}

export function requireInitiative(value: unknown): Initiative {
  if (!isInitiative(value)) throw new Error("Invalid initiative response");
  return value;
}

export function requireInitiatives(value: unknown): Initiative[] {
  if (!Array.isArray(value) || !value.every(isInitiative)) throw new Error("Invalid initiative list");
  return value;
}
