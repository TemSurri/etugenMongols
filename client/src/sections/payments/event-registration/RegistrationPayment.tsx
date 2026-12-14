import RegistrationOverlay from "./RegistrationOverlay";
import { useEffect, useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "../stripe";
import DonationPayment from "../donation/components/DonationPayment";
import { DONATION_COPY } from "../donation/content/donationCopy";
import { cancelDonationPayment } from "../donation/api/donationApi";
import type { Lang } from "../../../context/language";
import type { PaymentIntent } from "@stripe/stripe-js";
import { refreshRegistrationCsrf } from "../../registrations/userRegistrationApi";

function RegistrationPaymentContent({ secret, lang, onCancel, onComplete, returnUrl, estimate, action = "EVENT_REGISTRATION" }: { action?: "DONATION" | "EVENT_REGISTRATION"; secret: string; lang: Lang; onCancel: () => void; onComplete: () => void; returnUrl: string; estimate?: number }) {
  const [intent, setIntent] = useState<PaymentIntent | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    // Stripe redirects include a secret; retain it only in component memory.
    if (window.location.search.includes("payment_intent_client_secret")) window.history.replaceState(null, "", window.location.pathname);
    void (async () => {
      try {
        const stripe = await stripePromise;
        if (!stripe) throw new Error("Stripe unavailable");
        const result = await stripe.retrievePaymentIntent(secret);
        if (result.error || !result.paymentIntent) throw new Error("Payment unavailable");
        if (live) { setIntent(result.paymentIntent); setError(false); }
      } catch { if (live) setError(true); }
    })();
    return () => { live = false; };
  }, [secret, attempt]);
  const t = (en: string, mn: string) => lang === "mn" ? mn : en;
  const copy = action === "DONATION" ? DONATION_COPY[lang] : { ...DONATION_COPY[lang],
    eventPaymentTitle: t("Registration payment", "Бүртгэлийн төлбөр"),
    eventPaymentDescription: t("Review the final payment total below. Registration is completed separately after payment is processed.", "Доорх эцсийн төлбөрийг шалгана уу. Төлбөр боловсруулагдсаны дараа бүртгэл баталгаажна."),
    eventSuccessTitle: t("Payment received", "Төлбөр хүлээн авлаа"),
    eventSuccessDescription: t("Your payment succeeded. Registration fulfillment is still being processed separately. Look for your registration confirmation email; do not submit another registration while waiting.", "Төлбөр амжилттай. Бүртгэлийг тусад нь боловсруулж байна. Баталгаажуулах имэйлийг хүлээнэ үү. Дахин бүртгэл бүү илгээнэ үү."),
    backToEvents: t("Back to details", "Мэдээлэл рүү буцах"),
    queuedDescription: t("Payment confirmation alone does not confirm your registration.", "Төлбөрийн баталгаажуулалт нь бүртгэл баталгаажсан гэсэн үг биш."),
    paymentSuccessEmail: t("The registration confirmation email is sent when fulfillment completes.", "Бүртгэл хийгдэж дуусахад баталгаажуулах имэйл илгээгдэнэ."),
    paymentProcessingDescription: t("Stripe is still processing your payment. Your registration is not yet confirmed. Please wait for your registration confirmation email before submitting again.", "Stripe төлбөрийг боловсруулж байна. Бүртгэл хараахан баталгаажаагүй. Дахин илгээхээс өмнө баталгаажуулах имэйлийг хүлээнэ үү."),
  };
  if (error) return <div role="alert" className="space-y-4 p-7 sm:p-9"><p>{t("Unable to load the payment. No new registration will be submitted when you retry.", "Төлбөрийг ачаалж чадсангүй. Дахин оролдоход шинэ бүртгэл илгээхгүй.")}</p><button className="workspace-button-secondary" onClick={() => { setError(false); setAttempt(v => v + 1); }}>{t("Retry payment", "Дахин оролдох")}</button></div>;
  if (!intent) return <p role="status" className="request-shimmer p-9 text-center text-sm">{t("Loading secure payment…", "Төлбөрийг ачаалж байна…")}</p>;
  const initialState = intent.status === "succeeded" ? "success" : intent.status === "processing" ? "processing" : ["canceled", "requires_capture"].includes(intent.status) ? "invalid" : "payment";
  return <div className="mx-auto max-w-[620px]">
    {estimate !== undefined && estimate !== intent.amount && <p role="alert" className="mb-4 border border-[#9a7b26] p-4 text-sm">{t("The server’s payment total differs from the estimate. Review the total carefully before paying, or cancel and contact us.", "Серверийн төлбөр тооцоолсон дүнгээс ялгаатай байна. Төлөхөөсөө өмнө дүнг шалгана уу, эсвэл цуцалж бидэнтэй холбогдоно уу.")}</p>}
    <Elements stripe={stripePromise} options={{ clientSecret: secret, appearance: { theme: "stripe", variables: { colorPrimary: "#303824", borderRadius: "0px" } } }}>
      <DonationPayment action={action} amount={intent.amount} currency={intent.currency} copy={copy} initialState={initialState} returnUrl={action === "DONATION" ? returnUrl + "?paymentKind=donation" : returnUrl} onCancel={async () => { await refreshRegistrationCsrf(); await cancelDonationPayment(); onCancel(); }} onComplete={onComplete} />
    </Elements>
  </div>;
}

export default function RegistrationPayment(props: Parameters<typeof RegistrationPaymentContent>[0]) {
  return <RegistrationOverlay label={props.lang === "mn" ? "Төлбөр" : "Payment"}><RegistrationPaymentContent {...props} /></RegistrationOverlay>;
}
