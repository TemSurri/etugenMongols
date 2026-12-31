import type { Initiative } from "../../initiatives/contracts";
import type { Lang } from "../../../context/language";

export function remainingSpotsLabel(spots: Initiative["availableSpots"], lang: Lang) {
  if (spots === null || spots < 1 || spots > 10) return null;
  if (lang === "mn") return `Сул орон тоо: ${spots}`;
  return spots === 1 ? "1 spot remaining" : `${spots} spots remaining`;
}

// The initiative's registration setting is authoritative for these offline instructions.
export function canRegisterForEvent(event: Pick<Initiative, "type" | "registerable">) {
  return (event.type === "EVENT" || event.type === "PROGRAM") && event.registerable;
}
