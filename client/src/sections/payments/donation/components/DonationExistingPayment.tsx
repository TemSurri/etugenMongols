import { RequestLabel } from "../../../../components/RequestLabel";
import { memo, useState } from "react";
import { DropdownChevron } from "../../../../components/DropdownChevron";
import { canResumeDonation } from "../contracts/donationContracts";
import { registrationPaymentSummary } from "../../../registrations/userRegistrationContracts";
import { formatPaymentAmount } from "../../formatPaymentAmount";

import type {
  DonationCopy,
  PaymentResult,
} from "../types/donationTypes";

type DonationExistingPaymentProps = {
  embedded?: boolean;
  canContinue?: boolean;
  copy: DonationCopy;

  payment: PaymentResult;

  onContinue: () => void;

  onCancel: () => void;

  loading: boolean;

  error: string | null;
};

function DonationExistingPayment({
  copy,
  payment,
  onContinue,
  onCancel,
  loading,
  error,
  embedded = false,
  canContinue = canResumeDonation(payment),
}: DonationExistingPaymentProps) {
  const [cancelling, setCancelling] = useState(false);
  const registration = registrationPaymentSummary(payment);
  const isEventRegistration = payment.kind === "REGISTRATION";
  const { amount, currency } = payment.desc;
  const email = isEventRegistration ? registration?.email : payment.desc.email;
  // Registration context stores cents and the payment service fixes its currency to CAD.
  // Donation context retains dollars and its explicit currency.
  const formattedAmount = isEventRegistration
    ? registration?.amount != null ? formatPaymentAmount(registration.amount, "CAD") : "—"
    : typeof amount === "number" && Number.isFinite(amount) && typeof currency === "string" && /^[a-z]{3}$/i.test(currency)
      ? formatPaymentAmount(Math.round(amount * 100), currency) : "—";
  const payerName = registration?.payerName ?? "";
  const attendeeCount = registration?.attendeeCount ?? null;

  return (
    <div
      className={embedded ? "flex justify-center" : `
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/35
        px-5
      `}
    >
      <section
        role="dialog"
        aria-modal="true"
        className={`
          w-full
          max-w-md
          max-h-[calc(100dvh-4rem)]
          overflow-y-auto
          bg-[#fffaf0]
          p-7
          text-[#303824]
          shadow-2xl
          transition-all
          duration-300
          sm:p-8

          ${loading ? "scale-[0.995] opacity-90" : "scale-100 opacity-100"}
        `}
      >
        <h2
          className="
            text-xl
            font-medium
            tracking-tight
          "
        >
          {copy.existingPaymentTitle}
        </h2>

        <p
          className="
            mt-3
            text-sm
            leading-6
            text-[#69705c]
          "
        >
          {isEventRegistration
            ? copy.existingEventDescription
            : payment.kind === "DONATION" ? copy.existingDonationDescription : copy.existingPaymentDescription}
        </p>

        <div
          className="
            mt-6
            border-y
            border-[#303824]/15
            py-4
          "
        >
          <div
            className="
              flex
              items-center
              justify-between
              gap-5
              text-sm
            "
          >
            <span
              className="
                text-[#69705c]
              "
            >
              {copy.existingPaymentType}
            </span>

            <span
              className="
                font-medium
              "
            >
              {isEventRegistration ? copy.eventRegistration : payment.kind === "DONATION" ? copy.donation : payment.kind}
            </span>
          </div>

          <div
            className="
              mt-3
              flex
              items-center
              justify-between
              gap-5
              text-sm
            "
          >
            <span
              className="
                text-[#69705c]
              "
            >
              {copy.existingPaymentAmount}
            </span>

            <span
              className="
                font-medium
              "
            >
              {formattedAmount}
            </span>
          </div>

          <div
            className="
              mt-3
              flex
              items-center
              justify-between
              gap-5
              text-sm
            "
          >
            <span
              className="
                text-[#69705c]
              "
            >
              {copy.existingPaymentEmail}
            </span>

            <span
              className="
                min-w-0
                break-all
                text-right
                font-medium
              "
            >
              {typeof email === "string" ? email : "—"}
            </span>
          </div>

          {isEventRegistration && <div className="mt-3 flex items-start justify-between gap-5 text-sm">
            <span className="text-[#69705c]">{copy.existingPaymentInitiative}</span>
            <span className="min-w-0 break-words text-right font-medium">{registration?.initiativeName ?? "—"}</span>
          </div>}

          {isEventRegistration && payerName && (
            <div
              className="
                  mt-3
                  flex
                  items-center
                  justify-between
                  gap-5
                  text-sm
                "
            >
              <span
                className="
                    text-[#69705c]
                  "
              >
                {copy.existingPaymentPayer}
              </span>

              <span
                className="
                    min-w-0 break-words text-right font-medium
                  "
              >
                {payerName}
              </span>
            </div>
          )}

          {isEventRegistration && (
            <div
              className="
                  mt-3
                  flex
                  items-center
                  justify-between
                  gap-5
                  text-sm
                "
            >
              <span
                className="
                    text-[#69705c]
                  "
              >
                {copy.existingPaymentAttendees}
              </span>

              <span
                className="
                    font-medium
                  "
              >
                {attendeeCount ?? "—"}
              </span>
            </div>
          )}
        </div>

        {isEventRegistration && <details className="group mt-5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
            <span>{copy.existingPaymentAttendees}{attendeeCount !== null ? ` (${attendeeCount})` : ""}</span>
            <DropdownChevron className="text-[#69705c] group-open:rotate-180" />
          </summary>
          {registration?.registrants?.length ? <ol className="mt-3 divide-y divide-[#303824]/15 border-y border-[#303824]/15">
            {registration.registrants.map((person, index) => <li key={index} className="py-4">
              <h4 className="text-xs font-medium uppercase tracking-wider text-[#7d6b38]">{copy.existingPaymentRegistrant} {index + 1}</h4>
              <dl className="mt-2 grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-x-4 gap-y-2 text-sm">
                <dt className="text-[#69705c]">{copy.firstNameLabel}</dt><dd className="min-w-0 break-words text-right">{person.firstName ?? copy.existingPaymentMissingDetails}</dd>
                <dt className="text-[#69705c]">{copy.lastNameLabel}</dt><dd className="min-w-0 break-words text-right">{person.lastName ?? copy.existingPaymentMissingDetails}</dd>
                <dt className="text-[#69705c]">{copy.emailLabel}</dt><dd className="min-w-0 break-all text-right">{person.email ?? copy.existingPaymentMissingDetails}</dd>
              </dl>
            </li>)}
          </ol> : <p className="mt-2 text-sm text-[#69705c]">{copy.existingPaymentMissingDetails}</p>}
        </details>}

        {error && <p role="alert">{error}</p>}

        <div
          className="
            mt-6
            flex
            flex-col
            gap-3
            sm:flex-row sm:flex-wrap
          "
        >
          <button
            type="button"
            disabled={loading || !canContinue}
            onClick={() => { setCancelling(false); onContinue(); }}
            className="
              inline-flex
              flex-1
              items-center
              justify-center
              bg-[#303824]
              px-5
              py-3.5
              text-sm
              font-medium
              text-[#fffaf0]
              transition-colors
              duration-150
              hover:bg-[#242a1b]
              disabled:cursor-wait
              disabled:opacity-60
            "
          >
            <RequestLabel busy={loading && !cancelling} idle={copy.continueExisting} pending={copy.processing} />
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={() => { setCancelling(true); onCancel(); }}
            className="
              inline-flex
              flex-1
              items-center
              justify-center
              gap-2
              border
              border-[#303824]/20
              px-5
              py-3.5
              text-sm
              font-medium
              text-[#303824]
              transition-all
              duration-200
              hover:border-[#303824]/45
              hover:bg-[#303824]/[0.035]
              disabled:cursor-wait
              disabled:opacity-70
            "
          >
            <RequestLabel busy={loading && cancelling} idle={copy.cancelExisting} pending={copy.cancelling} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default memo(DonationExistingPayment);
