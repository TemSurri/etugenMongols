import axios from "axios";
import { getCurrentUser } from "../../../auth/api/authApi";
import { api } from "../../../../api/client";
import { requireDonationPayment } from "../contracts/donationContracts";
import type { DonationCheckoutRequest, PaymentResult } from "../contracts/donationContracts";

export async function checkoutDonation(request: DonationCheckoutRequest): Promise<PaymentResult | null> {
  const response = await api.post<unknown>("/payment/donate", request);
  // The action layer deliberately ignores rapid duplicate submissions.
  if (typeof response.data === "object" && response.data !== null &&
    "message" in response.data &&
    response.data.message === "This request is deemed as a duplicate action and should be ignored." &&
    Object.keys(response.data).length === 1) return null;
  return requireDonationPayment(response.data);
}

export async function resumeDonationPayment(): Promise<string | null> {
  const response = await api.post<unknown>("/payment/resume-payment", undefined, {
    responseType: "text",
    validateStatus: (status) => status === 200 || status === 404,
  });
  if (response.status === 404 || response.data == null || response.data === "") return null;
  if (typeof response.data !== "string" ||
    !/^pi_[a-zA-Z0-9]+_secret_[a-zA-Z0-9]+$/.test(response.data.trim())) {
    throw new Error("Invalid payment resume response");
  }
  return response.data.trim();
}

export async function cancelDonationPayment(): Promise<void> {
  await api.post("/payment/cancel-payment", undefined, {
    validateStatus: (status) => status === 204 || status === 404,
  });
}

export function donationRequestError(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error) && error.response?.status === 400) {
    const message = error.response.data?.message;
    if (typeof message === "string" && message.trim()) return message;
  }
  return fallback;
}

export async function verifyDonationSession(): Promise<boolean> {
  try {
    await getCurrentUser();
    return true;
  } catch (error) {
    if (axios.isAxiosError(error) &&
      (error.response?.status === 401 || error.response?.status === 403)) {
      return false;
    }
    throw error;
  }
}
