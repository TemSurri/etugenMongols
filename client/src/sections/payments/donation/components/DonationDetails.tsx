import { memo } from "react";
import { Plus } from "lucide-react";

import { checkoutInput } from "../../CheckoutLayout";
import type { DonationCopy } from "../types/donationTypes";

type DonationDetailsProps = {
  copy: DonationCopy;

  email: string;
  confirmEmail: string;
  firstName: string;
  lastName: string;
  anonymous: boolean;
  message: string;

  isLoggedIn: boolean;

  onEmailChange: (value: string) => void;

  onConfirmEmailChange: (value: string) => void;

  onFirstNameChange: (value: string) => void;

  onLastNameChange: (value: string) => void;

  onAnonymousChange: (value: boolean) => void;

  onMessageChange: (value: string) => void;
};

function DonationDetails({
  copy,
  email,
  confirmEmail,
  firstName,
  lastName,
  anonymous,
  message,
  isLoggedIn,
  onEmailChange,
  onConfirmEmailChange,
  onFirstNameChange,
  onLastNameChange,
  onAnonymousChange,
  onMessageChange,
}: DonationDetailsProps) {
  const emailsMatch =
    email.trim().toLowerCase() === confirmEmail.trim().toLowerCase();

  const showEmailMismatch =
    !isLoggedIn && confirmEmail.trim().length > 0 && !emailsMatch;


  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">{copy.detailsTitle}</h2>
      <label className="block text-sm font-medium">
        {copy.emailLabel}
        <input id="donation-email" type="email" autoComplete="email" required value={email}
          onChange={event => onEmailChange(event.target.value)} className={checkoutInput} />
      </label>
      {!isLoggedIn && (
        <div>
          <label className="block text-sm font-medium">
            {copy.confirmEmailLabel}
            <input id="donation-confirm-email" type="email" autoComplete="off" required value={confirmEmail}
              onChange={event => onConfirmEmailChange(event.target.value)}
              aria-invalid={showEmailMismatch} aria-describedby={showEmailMismatch ? "donation-confirm-email-error" : undefined}
              className={checkoutInput} />
          </label>
          {showEmailMismatch && <p id="donation-confirm-email-error" role="alert" className="mt-2 text-sm text-red-700">{copy.emailsDoNotMatch}</p>}
        </div>
      )}
      <label className="block text-sm font-medium">
        {copy.firstNameLabel}
        <input id="donation-first-name" type="text" autoComplete="given-name" required value={firstName}
          onChange={event => onFirstNameChange(event.target.value)} className={checkoutInput} />
      </label>
      <label className="block text-sm font-medium">
        {copy.lastNameLabel}
        <input id="donation-last-name" type="text" autoComplete="family-name" required value={lastName}
          onChange={event => onLastNameChange(event.target.value)} className={checkoutInput} />
      </label>
      <label className="flex min-h-7 cursor-pointer items-center gap-3 text-sm">
        <input type="checkbox" checked={anonymous} onChange={event => onAnonymousChange(event.target.checked)}
          className="size-4 accent-[#303824]" />
        {copy.anonymousLabel}
      </label>
      <details className="group">
        <summary className="inline-flex min-h-8 cursor-pointer items-center gap-2 text-sm font-semibold hover:text-[#80621f]">
          <Plus aria-hidden="true" size={15} className="motion-safe:transition-transform group-open:rotate-45" />
          {copy.messageLabel}
        </summary>
        <textarea id="donation-message" aria-label={copy.messageTitle} value={message}
          onChange={event => onMessageChange(event.target.value)} placeholder={copy.messagePlaceholder}
          rows={3} maxLength={500} className={checkoutInput + " resize-y"} />
        <p className="mt-1 text-right text-xs text-[#59604d]">{message.length}/500</p>
      </details>
    </section>
  );
}

export default memo(DonationDetails);
