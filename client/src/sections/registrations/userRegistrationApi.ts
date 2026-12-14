import axios from "axios";
import { api } from "../../api/client";
import { requireUserRegistrationResult, type UserRegistrationRequest } from "./userRegistrationContracts";
// @RestController's value is a bean name, not a URL prefix: the current mapping is /register.
export async function registerUser(request: UserRegistrationRequest) {
  await refreshRegistrationCsrf();
  return requireUserRegistrationResult((await api.post<unknown>("/register", request)).data);
}
export async function refreshRegistrationCsrf() {
  const response = await api.get<{ token: string }>("/csrf");
  if (typeof response.data?.token !== "string" || !response.data.token) throw new Error("Session token unavailable");
  api.defaults.headers.common["X-XSRF-TOKEN"] = response.data.token;
}
export function registrationError(error: unknown, mn: boolean) {
  if (axios.isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0)) return mn ? "Бүртгэлийн хүсэлтэд хандах эрх олгогдоогүй. Нэвтэрч дахин оролдоно уу, эсвэл бидэнтэй холбогдоно уу." : "Registration access was denied. Sign in and try again, or contact us if it continues.";
  return mn ? "Хүсэлтийн үр дүнг баталгаажуулж чадсангүй. Дахин илгээхээсээ өмнө имэйл болон бүртгэлээ шалгана уу." : "We couldn’t confirm the outcome. Check your email and registrations before submitting again.";
}
