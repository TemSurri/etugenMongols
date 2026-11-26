import { api } from "../../api/client";
import { requireRegistration, requireRegistrations, type CreateRegistrationRequest, type RegistrationUpdate } from "./contracts";

// These are the controller's current mappings; it has no /registrations path prefix.
export async function getInitiativeRegistrations(id: string) {
  return requireRegistrations((await api.get<unknown>(`/admin/registration/${encodeURIComponent(id)}`)).data);
}
export async function getUserRegistrations() {
  return requireRegistrations((await api.get<unknown>("/user-registrations")).data);
}
export async function createRegistration(request: CreateRegistrationRequest) {
  return requireRegistration((await api.post<unknown>("/admin/create-registration", request)).data);
}
export async function updateRegistration(id: string, request: RegistrationUpdate) {
  return requireRegistration((await api.patch<unknown>(`/admin/edit-registration/${encodeURIComponent(id)}`, request)).data);
}
