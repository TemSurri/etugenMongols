import { api } from "../../api/client";
import { requireInitiative, requireInitiatives, type CreateInitiativeRequest, type InitiativeUpdate } from "./contracts";

export const INITIATIVES_CHANGED = "initiatives-changed";

export async function getPublishedEvents() {
  return requireInitiatives((await api.get<unknown>("/initiatives/events/published")).data)
    .filter(item => item.type === "EVENT" && item.published);
}

export async function getAdminInitiatives() {
  return requireInitiatives((await api.get<unknown>("/initiatives/admin/events")).data);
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
