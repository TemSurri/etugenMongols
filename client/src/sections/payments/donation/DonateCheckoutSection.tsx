import { memo, useEffect } from "react";

import { createPortal } from "react-dom";

import { Elements } from "@stripe/react-stripe-js";

import type { Lang } from "./types/donationTypes";

import { DONATION_COPY } from "./content/donationCopy";

import { stripePromise } from "../stripe";

import { useDonationCheckout } from "./hooks/useDonationCheckout";

import DonationAmount from "./components/DonationAmount";

import DonationAccountStatus from "./components/DonationAccountStatus";

import DonationDetails from "./components/DonationDetails";

import DonationSummary from "./components/DonationSummary";

import { CheckoutLayout } from "../CheckoutLayout";

import DonationExistingPayment from "./components/DonationExistingPayment";

import { paymentMedia } from "../media";
import DonationPayment from "./components/DonationPayment";

type DonateCheckoutSectionProps = {
  lang: Lang;
};

function DonateCheckoutSection({ lang }: DonateCheckoutSectionProps) {
  const safeLang: Lang = lang === "mn" ? "mn" : "en";

  const copy = DONATION_COPY[safeLang];

  const {
    activePayment,
    amount,
    amountError,
    amountSectionRef,
    anonymous,
    authLoading,
    confirmEmail,
    email,
    error,
    existingPayment,
    firstName,
    formattedAmount,
    handleAmountChange,
    handleCancelActivePayment,
    handleCancelExistingPayment,
    handleContinueExistingPayment,
    handleQuickAmountSelect,
    handleSubmit,
    isLoggedIn,
    lastName,
    message,
    numericAmount,
    setAnonymous,
    setConfirmEmail,
    setEmail,
    setFirstName,
    setLastName,
    setMessage,
    submitting,
    user,
  } = useDonationCheckout(copy);

  const modalOpen = Boolean(activePayment || existingPayment || submitting);

  useEffect(() => {
    if (!modalOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [modalOpen]);

  const paymentPortal =
    typeof document !== "undefined"
      ? createPortal(
          <>
            {submitting && !activePayment && !existingPayment && (
              <div
                className="
                    fixed
                    inset-0
                    z-[9999]
                    overflow-y-auto
                    bg-black/50
                    px-4
                    pb-8
                    pt-24
                    backdrop-blur-[2px]
                    sm:px-6
                    sm:pb-10
                    sm:pt-28
                  "
              >
                <div
                  className="
                      flex
                      min-h-full
                      items-start
                      justify-center
                    "
                >
                  <div
                    className="
                        w-full
                        max-w-sm
                        bg-white
                        px-8
                        py-10
                        text-center
                        text-[#303824]
                        shadow-2xl
                      "
                  >
                    <img
                      src={paymentMedia.logo}
                      alt="Etugen Mongols"
                      className="
                          mx-auto
                          h-16
                          w-16
                          animate-pulse
                          object-contain
                        "
                    />

                    <p
                      className="
                          mt-5
                          text-sm
                          font-medium
                          text-[#59604d]
                        "
                    >
                      {copy.processing}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {existingPayment && (
              <div
                className="
                    fixed
                    inset-0
                    z-[9999]
                  "
              >
                <DonationExistingPayment
                  copy={copy}
                  payment={existingPayment}
                  loading={submitting}
                  error={error}
                  onContinue={handleContinueExistingPayment}
                  onCancel={handleCancelExistingPayment}
                />
              </div>
            )}

            {activePayment?.clientSecret && (
              <div
                className="
                    fixed
                    inset-0
                    z-[9999]
                    overflow-y-auto
                    bg-black/50
                    px-4
                    pb-8
                    pt-24
                    backdrop-blur-[2px]
                    sm:px-6
                    sm:pb-12
                    sm:pt-28
                  "
              >
                <div
                  className="
                      flex
                      min-h-full
                      items-start
                      justify-center
                    "
                >
                  <Elements
                    stripe={stripePromise}
                    options={{
                      clientSecret: activePayment.clientSecret ?? undefined,

                      appearance: {
                        theme: "stripe",

                        variables: {
                          colorPrimary: "#303824",

                          colorBackground: "#ffffff",

                          colorText: "#303824",

                          colorDanger: "#b91c1c",

                          borderRadius: "0px",
                        },
                      },
                    }}
                  >
                    <DonationPayment
                      action={activePayment.action}
                      amount={activePayment.amount}
                      currency={activePayment.currency}
                      copy={copy}
                      onCancel={handleCancelActivePayment}
                      onComplete={() => {
                        if (activePayment?.action === "EVENT_REGISTRATION") {
                          window.location.assign("/events");

                          return;
                        }

                        window.location.assign("/");
                      }}
                    />
                  </Elements>
                </div>
              </div>
            )}
          </>,

          document.body,
        )
      : null;

  const account = (
    <DonationAccountStatus copy={copy} loading={authLoading} isLoggedIn={isLoggedIn} user={user} />
  );

  return (
    <>
      <form onSubmit={handleSubmit} noValidate>
        <CheckoutLayout
          account={!isLoggedIn && account}
          summary={
            <DonationSummary
              copy={copy}
              formattedAmount={formattedAmount}
              submitting={submitting}
              authLoading={authLoading}
              error={error}
            />
          }
        >
          <div ref={amountSectionRef} className="mb-6">
            <DonationAmount
              copy={copy}
              amount={amount}
              numericAmount={numericAmount}
              error={amountError}
              onAmountChange={handleAmountChange}
              onQuickAmountSelect={handleQuickAmountSelect}
            />
          </div>
          {isLoggedIn && account}
          <DonationDetails
            copy={copy}
            email={email}
            confirmEmail={confirmEmail}
            firstName={firstName}
            lastName={lastName}
            anonymous={anonymous}
            message={message}
            isLoggedIn={isLoggedIn}
            onEmailChange={setEmail}
            onConfirmEmailChange={setConfirmEmail}
            onFirstNameChange={setFirstName}
            onLastNameChange={setLastName}
            onAnonymousChange={setAnonymous}
            onMessageChange={setMessage}
          />
        </CheckoutLayout>
      </form>

      {paymentPortal}
    </>
  );
}

export default memo(DonateCheckoutSection);
