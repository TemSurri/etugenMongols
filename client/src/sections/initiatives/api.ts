import { api } from "../../api/client";
import { requireInitiative, requireInitiatives, type CreateInitiativeRequest, type InitiativeUpdate, type Initiative } from "./contracts";

export const INITIATIVES_CHANGED = "initiatives-changed";

export async function getPublishedEvents() {
  return requireInitiatives((await api.get<unknown>("/initiatives/events/published")).data)
    .filter(item => item.type === "EVENT" && item.published);
}

export async function getPublishedPrograms() {
  return requireInitiatives((await api.get<unknown>("/initiatives/programs/published")).data)
    .filter(item => item.type === "PROGRAM" && item.published);
}

export async function getAdminInitiatives() {
  const responses = await Promise.all([api.get<unknown>("/initiatives/admin/events"), api.get<unknown>("/initiatives/admin/programs")]);
  return responses.flatMap((response, index) => requireInitiatives(response.data).filter(item => item.type === (index === 0 ? "EVENT" : "PROGRAM")));
}

// No single-record GET exists; use the read endpoint for the saved initiative's type.
export async function refreshInitiative(item: Initiative) {
  const path = item.type === "PROGRAM" ? "/initiatives/admin/programs" : "/initiatives/admin/events";
  const items = requireInitiatives((await api.get<unknown>(path)).data);
  const updated = items.find(value => value.id === item.id);
  if (!updated) throw new Error("Saved initiative could not be retrieved");
  return updated;
}

export async function createInitiative(request: CreateInitiativeRequest) {
  const response = await api.post<unknown>("/initiatives/admin/create", request);
  window.dispatchEvent(new Event(INITIATIVES_CHANGED));
  return requireInitiative(response.data);
}

export async function updateInitiative(id: string, changes: InitiativeUpdate[]) {
  const response = await api.patch<unknown>(`/initiatives/admin/edit/${encodeURIComponent(id)}`, changes);
  window.dispatchEvent(new Event(INITIATIVES_CHANGED));
  return requireInitiative(response.data);
}
