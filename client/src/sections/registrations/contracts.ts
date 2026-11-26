export type Participant = { firstName: string; lastName: string; email: string | null };
export type RegistrationStatus = "REGISTERED" | "CANCELLED";
export type Registration = {
  id: string;
  initiativeId: string;
  registrantCount: number;
  userId: number | null;
  firstName: string;
  lastName: string;
  email: string;
  registrants: Participant[];
  status: RegistrationStatus;
  createdAt: string;
  updatedAt: string;
};
export type CreateRegistrationRequest = {
  initiativeId: string;
  payeeId: number | null;
  payeeFName: string;
  payeeLName: string;
  payeeEmail: string;
  registrants: Participant[];
};
export type RegistrationUpdate =
  | { type: "UPDATE_REGISTRANTS"; newRegistrantList: Participant[] }
  | { type: "UPDATE_STATUS"; newStatus: RegistrationStatus };

function isParticipant(value: unknown): value is Participant {
  if (!value || typeof value !== "object") return false;
  const p = value as Participant;
  return typeof p.firstName === "string" && typeof p.lastName === "string" && (p.email === null || typeof p.email === "string");
}
export function requireRegistration(value: unknown): Registration {
  if (!value || typeof value !== "object") throw new Error("Invalid registration response");
  const r = value as Registration;
  if (![r.id, r.initiativeId, r.firstName, r.lastName, r.email, r.createdAt, r.updatedAt].every(v => typeof v === "string") ||
    !(r.userId === null || Number.isSafeInteger(r.userId)) ||
    !Number.isInteger(r.registrantCount) || !Array.isArray(r.registrants) || !r.registrants.every(isParticipant) ||
    r.registrantCount !== r.registrants.length || !(r.status === "REGISTERED" || r.status === "CANCELLED")) {
    throw new Error("Invalid registration response");
  }
  return r;
}
export function requireRegistrations(value: unknown): Registration[] {
  if (!Array.isArray(value)) throw new Error("Invalid registration list");
  return value.map(requireRegistration);
}
