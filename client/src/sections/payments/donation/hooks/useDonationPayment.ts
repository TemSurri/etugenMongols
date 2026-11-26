import { canContinueDonation, canResumeDonation, type PaymentResult } from "../contracts/donationContracts";

import { useCallback, useRef, useState, type FormEvent } from "react";

import {
  cancelDonationPayment,
  resumeDonationPayment,
  checkoutDonation,
  donationRequestError,
  verifyDonationSession,
} from "../api/donationApi";

import type {
  ActivePayment,
  DonationCheckoutRequest,
  DonationCopy,
} from "../types/donationTypes";
import type { useDonationDetails } from "./useDonationDetails";
type Options = ReturnType<typeof useDonationDetails> & {
  copy: DonationCopy;
  isLoggedIn: boolean;
  clearAuth: () => void;
};
export function useDonationPayment({
  copy,
  isLoggedIn,
  clearAuth,
  amount,
  email,
  confirmEmail,
  firstName,
  lastName,
  anonymous,
  message,
  setError,
  setAmountError,
  numericAmount,
  scrollToField,
  scrollToAmount,
}: Options) {
  const [submitting, setSubmitting] = useState(false);
  const pending = useRef(false);

  const [existingPayment, setExistingPayment] =
    useState<PaymentResult | null>(null);

  const [activePayment, setActivePayment] = useState<ActivePayment | null>(
    null,
  );

  const continueDonationToStripe = useCallback(
    (payment: PaymentResult) => {
      if (!canContinueDonation(payment)) {
        setError(copy.error);
        return;
      }
      const active: ActivePayment = {
        result: payment.result,
        clientSecret: payment.clientSecret,
        action: "DONATION",
        // Donation context uses dollars; the existing payment UI formats cents.
        amount: Math.round((payment.desc.amount as number) * 100),
        currency: payment.desc.currency as string,
        email: payment.desc.email as string,
        actionPayload: payment.desc,
      };
      setExistingPayment(null);
      setActivePayment(active);
    },
    [copy.error, setError],
  );

  const handleContinueExistingPayment = useCallback(async () => {
    if (!existingPayment || pending.current || !canResumeDonation(existingPayment)) {
      return;
    }

    try {
      pending.current = true;
      setSubmitting(true);
      setError(null);
      const clientSecret = await resumeDonationPayment();
      if (!clientSecret) {
        setExistingPayment(null);
        setError(copy.paymentInvalidDescription);
        return;
      }
      continueDonationToStripe({ ...existingPayment, clientSecret });
    } catch {
      // Do not log an Axios response that could contain a client secret.
      setError(copy.error);
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }, [continueDonationToStripe, existingPayment, submitting, setError, copy.error, copy.paymentInvalidDescription]);

  const handleCancelExistingPayment = useCallback(async () => {
    if (!existingPayment || pending.current) {
      return;
    }

    try {
      pending.current = true;
      setSubmitting(true);

      setError(null);

      await cancelDonationPayment();

      setExistingPayment(null);
    } catch (requestError) {
      console.error("Could not cancel payment:", requestError);

      setError(copy.paymentCancelError);
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }, [copy.paymentCancelError, existingPayment, submitting, setError]);

  const handleCancelActivePayment = useCallback(async () => {
    if (!activePayment) {
      return;
    }

    await cancelDonationPayment();

    setActivePayment(null);
  }, [activePayment]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (pending.current || activePayment || existingPayment) {
        return;
      }

      setError(null);

      setAmountError(null);

      const cleanAmount = amount.trim();

      const cleanEmail = email.trim().toLowerCase();

      const cleanConfirmEmail = confirmEmail.trim().toLowerCase();

      const cleanFirstName = firstName.trim();

      const cleanLastName = lastName.trim();

      const cleanMessage = message.trim();

      const amountFormatValid = /^\d+(?:\.\d{1,2})?$/.test(cleanAmount);

      if (!amountFormatValid) {
        setAmountError(copy.amountDecimalPlaces);

        scrollToAmount();

        return;
      }

      if (!Number.isFinite(numericAmount) || numericAmount < 1) {
        setAmountError(copy.amountMinimum);

        scrollToAmount();

        return;
      }

      if (!cleanEmail) {
        setError(copy.required);

        scrollToField("donation-email");

        return;
      }

      if (!cleanFirstName) {
        setError(copy.required);

        scrollToField("donation-first-name");

        return;
      }

      if (!cleanLastName) {
        setError(copy.required);

        scrollToField("donation-last-name");

        return;
      }

      if (
        !isLoggedIn &&
        (!cleanConfirmEmail || cleanEmail !== cleanConfirmEmail)
      ) {
        setError(copy.emailsDoNotMatch);

        scrollToField("donation-confirm-email");

        return;
      }

      const request: DonationCheckoutRequest = {
        amount: numericAmount,

        email: cleanEmail,

        currency: "cad",

        anon: anonymous,
      };

      if (cleanMessage) {
        request.msg = cleanMessage;
      }

      try {
        pending.current = true;
        setSubmitting(true);
        const wasLoggedIn = localStorage.getItem("wasLoggedIn") === "true";

        if (wasLoggedIn) {
          const sessionValid = await verifyDonationSession();

          if (!sessionValid) {
            alert(
              "Sorry, your session has timed out. Please log in again before continuing.",
            );

            clearAuth();

            return;
          }
        }

        const result = await checkoutDonation(request);

        if (!result) {
          setError(copy.duplicateRequest);
          return;
        }

        switch (result.result) {
          case "CREATED":
            continueDonationToStripe(result);

            return;

          case "EXISTING_DUPLICATE":
          case "CONFIRM_EXISTING":
            setExistingPayment(result);
            return;

          case "FAILED":
            setError(copy.error);
            return;

          default:
            setError(copy.error);
        }
      } catch (requestError) {


        setError(donationRequestError(requestError, copy.error));
      } finally {
        pending.current = false;
      setSubmitting(false);
      }
    },
    [
      activePayment,
      existingPayment,
      copy.duplicateRequest,
      amount,
      anonymous,
      clearAuth,
      confirmEmail,
      continueDonationToStripe,
      copy.amountDecimalPlaces,
      copy.amountMinimum,
      copy.emailsDoNotMatch,
      copy.error,
      copy.required,
      email,
      firstName,
      isLoggedIn,
      lastName,
      message,
      numericAmount,
      scrollToAmount,
      scrollToField,
      submitting,
      setError,
      setAmountError,
    ],
  );
  return {
    submitting,
    setSubmitting,
    existingPayment,
    setExistingPayment,
    activePayment,
    setActivePayment,
    continueDonationToStripe,
    handleContinueExistingPayment,
    handleCancelExistingPayment,
    handleCancelActivePayment,
    handleSubmit,
  };
}
