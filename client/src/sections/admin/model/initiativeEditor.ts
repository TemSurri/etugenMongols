import type { CreateInitiativeRequest, Initiative, InitiativeType, InitiativeUpdate } from "../../initiatives/contracts";

export type InitiativeForm = {
  slug: string; type: InitiativeType;
  titleEn: string; titleMn: string; descriptionEn: string; descriptionMn: string;
  startTime: string; endTime: string; dates: string[]; location: string;
  registerable: boolean; cost: string; spots: string;
  coverImage: string; coverImageAltEn: string; coverImageAltMn: string;
};
export function initiativeForm(item?: Initiative): InitiativeForm {
  return {
    slug: item?.slug ?? "", type: item?.type ?? "EVENT",
    titleEn: item?.titleEn ?? "", titleMn: item?.titleMn ?? "",
    descriptionEn: item?.descriptionEn ?? "", descriptionMn: item?.descriptionMn ?? "",
    startTime: item?.startTime ?? "", endTime: item?.endTime ?? "", dates: [...(item?.dates ?? [])],
    location: item?.location ?? "", registerable: item?.registerable ?? false,
    cost: item?.registrationCost == null ? "" : (item.registrationCost / 100).toFixed(2),
    spots: item?.availableSpots?.toString() ?? "",
    coverImage: item?.coverImage ?? "", coverImageAltEn: item?.coverImageAltEn ?? "", coverImageAltMn: item?.coverImageAltMn ?? "",
  };
}
const nullable = (v: string) => v.trim() || null;
export function createInitiativeBody(form: InitiativeForm): CreateInitiativeRequest {
  return {
    slug: form.slug.trim(), type: form.type,
    titleEn: nullable(form.titleEn), titleMn: nullable(form.titleMn),
    descriptionEn: nullable(form.descriptionEn), descriptionMn: nullable(form.descriptionMn),
    startsAt: form.startTime || null, endsAt: form.endTime || null,
    dateList: [...form.dates].sort(), location: nullable(form.location), registerable: form.registerable,
    registrationCost: form.cost.trim() === "" ? null : Math.round(Number(form.cost) * 100),
    availableSpots: form.spots.trim() === "" ? null : Number(form.spots),
    coverImage: nullable(form.coverImage), coverImageAltEn: nullable(form.coverImageAltEn), coverImageAltMn: nullable(form.coverImageAltMn),
  };
}
export function initiativeChanges(item: Initiative, form: InitiativeForm): InitiativeUpdate[] {
  const body = createInitiativeBody(form);
  const changes: InitiativeUpdate[] = [];
  const strings = {
    TITLE_EN: "titleEn", TITLE_MN: "titleMn", DESCRIPTION_EN: "descriptionEn", DESCRIPTION_MN: "descriptionMn",
    LOCATION: "location", COVER_IMAGE: "coverImage", COVER_IMAGE_ALT_EN: "coverImageAltEn", COVER_IMAGE_ALT_MN: "coverImageAltMn",
  } as const;
  for (const [category, key] of Object.entries(strings) as [keyof typeof strings, typeof strings[keyof typeof strings]][]) {
    if ((item[key] ?? "") !== (body[key] ?? "")) changes.push({ category, stringVal: body[key] ?? "" });
  }
  const time = (v: string | null) => v ? `${v.split(":")[0]}:${v.split(":")[1]}:${v.split(":")[2] ?? "00"}` : "";
  if (time(item.startTime) !== time(body.startsAt)) changes.push({ category: "START_TIME", timeVal: body.startsAt });
  if (time(item.endTime) !== time(body.endsAt)) changes.push({ category: "END_TIME", timeVal: body.endsAt });
  if (JSON.stringify([...item.dates].sort()) !== JSON.stringify(body.dateList)) changes.push({ category: "DATES", datesVal: body.dateList });
  if (item.registerable !== body.registerable) changes.push({ category: "REGISTERABLE", booleanVal: body.registerable });
  if (item.registrationCost !== body.registrationCost) changes.push({ category: "REGISTRATION_COST", longVal: body.registrationCost });
  if (item.availableSpots !== body.availableSpots) changes.push({ category: "AVAILABLE_SPOTS", integerVal: body.availableSpots });
  return changes;
}
export function canPublish(item: Initiative) {
  return Boolean(item.titleEn?.trim() && item.titleMn?.trim() && item.descriptionEn?.trim() && item.descriptionMn?.trim() && item.location?.trim() && item.dates.length && item.startTime && item.endTime && item.endTime > item.startTime);
}
