import { requireDonationPayment, type PaymentResult } from "../payments/donation/contracts/donationContracts";
import type { Participant } from "./contracts";
export type UserRegistrationRequest = { initiativeId: string; payeeFName: string; payeeLName: string; payeeEmail: string; registrants: Participant[] };
export type RegistrationResult =
  | { result: "REGISTERED" | "INVALID_REGISTRANTS" | "INSUFFICIENT_SPOTS" | "NOT_REGISTERABLE" | "INVALID_COST"; payment: null }
  | { result: "PAYMENT_REQUIRED" | "EXISTING_PAYMENT"; payment: PaymentResult };
export function requireUserRegistrationResult(value: unknown): RegistrationResult | null {
  if (!value || typeof value !== "object") throw new Error("Invalid registration response");
  const v = value as Record<string, unknown>;
  if (Object.keys(v).length === 1 && v.message === "This request is deemed as a duplicate action and should be ignored.") return null;
  if (v.result === "PAYMENT_REQUIRED" || v.result === "EXISTING_PAYMENT") {
    const payment = requireDonationPayment(v.payment);
    if (v.result === "PAYMENT_REQUIRED" && (payment.kind !== "REGISTRATION" || payment.result !== "CREATED" || !payment.clientSecret?.trim())) throw new Error("Invalid registration payment");
    return { result: v.result, payment };
  }
  if (["REGISTERED", "INVALID_REGISTRANTS", "INSUFFICIENT_SPOTS", "NOT_REGISTERABLE", "INVALID_COST"].includes(v.result as string) && v.payment === null) return v as RegistrationResult;
  throw new Error("Invalid registration response");
}
// Resuming uses the session's existing payment, not a new registration request.
export function canResumeRegistration(payment: PaymentResult): boolean {
  return payment.kind === "REGISTRATION" &&
    ["CREATED", "EXISTING_DUPLICATE", "CONFIRM_EXISTING"].includes(payment.result);
}
export function registrationPaymentSummary(payment: PaymentResult) {
  if (payment.kind !== "REGISTRATION") return null;
  const context = payment.desc;
  const request = context.request && typeof context.request === "object" && !Array.isArray(context.request)
    ? context.request as Record<string, unknown> : {};
  const text = (value: unknown) => typeof value === "string" && value.trim() ? value.trim() : null;
  return {
    amount: typeof context.amount === "number" && Number.isSafeInteger(context.amount) && context.amount >= 0 ? context.amount : null,
    initiativeName: text(context.initiativeName),
    email: text(request.payeeEmail),
    attendeeCount: Array.isArray(request.registrants) ? request.registrants.length : null,
    payerName: [text(request.payeeFName), text(request.payeeLName)].filter(Boolean).join(" "),
    registrants: Array.isArray(request.registrants) ? request.registrants.map((value: unknown) => {
      const person = value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
      return { firstName: text(person.firstName), lastName: text(person.lastName), email: text(person.email) };
    }) : null,
  };
}
