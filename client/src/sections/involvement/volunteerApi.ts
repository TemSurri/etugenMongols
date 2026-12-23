import { api } from "../../api/client";

export type VolunteerApplication = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  desc: string;
};

export type VolunteerStatus = "SUBMITTED" | "APPROVED";
export type VolunteerFilter = "ALL" | VolunteerStatus;

export type VolunteerListing = {
  id: string;
  fullName: string;
  createdAt: string;
  status: VolunteerStatus;
  isRead: boolean;
};

type Cursor = { cursorId: string | null; cursorCreatedAt: string | null };
export type VolunteerPage = Cursor & { volunteers: VolunteerListing[] };
export type VolunteerProfile = Omit<VolunteerListing, "fullName" | "isRead"> & {
  email: string;
  phone: string | null;
  desc: string;
  read: boolean;
  // The profile uses JavaBean getters getFName/getLName, unlike the create DTO.
  fname?: string;
  lname?: string;
  fName?: string;
  lName?: string;
};

const profilePath = (id: string) => `/volunteer/${encodeURIComponent(id)}`;

export const applyToVolunteer = (application: VolunteerApplication) =>
  api.post<void>("/volunteer", application);

export async function listVolunteers(filter: VolunteerFilter, cursor?: Cursor) {
  const params = {
    ...(filter === "ALL" ? {} : { status: filter }),
    ...(cursor?.cursorId && cursor.cursorCreatedAt
      ? { cursorId: cursor.cursorId, cursorCreatedAt: cursor.cursorCreatedAt } : {}),
  };
  return (await api.get<VolunteerPage>("/volunteer", { params })).data;
}

export async function getVolunteer(id: string) {
  return (await api.get<VolunteerProfile>(profilePath(id))).data;
}

export const updateVolunteerStatus = (id: string, status: VolunteerStatus) =>
  api.patch<void>(`${profilePath(id)}/status`, { status });

export const deleteVolunteer = (id: string) => api.delete<void>(profilePath(id));
