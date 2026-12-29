import { useLanguage } from "../../../../context/useLanguage";
import { CheckoutPage } from "../../CheckoutLayout";
import { DONATION_COPY } from "../content/donationCopy";
import DonateCheckoutSection from "../DonateCheckoutSection";

export default function DonateMoneyPage() {
  const { lang } = useLanguage();
  return (
    <CheckoutPage title={DONATION_COPY[lang].donationTitle}>
      <DonateCheckoutSection lang={lang} />
    </CheckoutPage>
  );
}
