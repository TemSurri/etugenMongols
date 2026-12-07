import type { Initiative } from "../../initiatives/contracts";

// The initiative's registration setting is authoritative for these offline instructions.
export function canRegisterForEvent(event: Pick<Initiative, "type" | "registerable">) {
  return (event.type === "EVENT" || event.type === "PROGRAM") && event.registerable;
}
