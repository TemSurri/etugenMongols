export type DonationCheckoutRequest = {
  amount: number;
  currency: string;
  email: string;
  anon: boolean;
  msg?: string;
};

export type PaymentResult = {
  result: "CREATED" | "EXISTING_DUPLICATE" | "CONFIRM_EXISTING" | "FAILED";
  clientSecret: string | null;
  kind: string;
  desc: Record<string, unknown>;
};

export function requireDonationPayment(value: unknown): PaymentResult {
  if (typeof value !== "object" || value === null) {
    throw new Error("Invalid donation response");
  }
  const payment = value as PaymentResult;
  if (
    !["CREATED", "EXISTING_DUPLICATE", "CONFIRM_EXISTING", "FAILED"].includes(payment.result) ||
    !(payment.clientSecret === null || typeof payment.clientSecret === "string") ||
    typeof payment.kind !== "string" ||
    !payment.desc || typeof payment.desc !== "object" || Array.isArray(payment.desc)
  ) {
    throw new Error("Invalid donation response");
  }
  return payment;
}

export function canResumeDonation(payment: PaymentResult): boolean {
  return payment.result !== "FAILED" && payment.kind === "DONATION" &&
    typeof payment.desc.amount === "number" && Number.isFinite(payment.desc.amount) &&
    typeof payment.desc.currency === "string" && /^[a-z]{3}$/i.test(payment.desc.currency) &&
    typeof payment.desc.email === "string";
}

export function canContinueDonation(payment: PaymentResult): boolean {
  return canResumeDonation(payment) && Boolean(payment.clientSecret?.trim());
}
