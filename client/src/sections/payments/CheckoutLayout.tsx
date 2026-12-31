import type { ReactNode } from "react";
import Footer from "../../components/navigation/SiteFooter";
import Header from "../../components/navigation/SiteHeader";
import { useLanguage } from "../../context/useLanguage";
import { siteMedia } from "../../media/siteMedia";
import { paymentMedia } from "./media";

type CheckoutPageProps = {
  title: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function CheckoutPage({ children, title, actions }: CheckoutPageProps) {
  const { lang, setLang } = useLanguage();
  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main className="workspace relative isolate min-h-svh bg-[#182010] px-3 pt-24 pb-10 text-[#27301d] sm:px-6 sm:pt-32">
        <img src={siteMedia.homeSlideshow[0]} alt="" className="fixed inset-0 -z-10 h-full w-full object-cover opacity-30" />
        {actions && <div className="mx-auto mb-3 max-w-[560px]">{actions}</div>}
        <div className="workspace-panel mx-auto max-w-[560px] rounded-sm px-4 pt-4 pb-6 sm:px-8 sm:pt-5 sm:pb-8">
          <header className="mb-5 text-center">
            <img src={paymentMedia.logo} alt="Etugen Mongols" width={56} height={56} className="mx-auto size-14 object-contain" />
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-balance sm:text-3xl">{title}</h1>
          </header>
          {children}
        </div>
      </main>
      <div className="relative bg-white">
        <Footer />
      </div>
    </>
  );
}

export const checkoutInput = "mt-1.5 block w-full min-w-0 rounded-sm border border-[#303824]/25 bg-white px-3 py-2 text-sm font-normal text-[#303824] transition-colors focus:border-[#937638] aria-invalid:border-red-700";

export const checkoutInset = "-mx-2 rounded-lg! bg-[#f3eee2] px-2 py-4 sm:-mx-4 sm:px-4";

export function CheckoutLayout({ children, summary }: { children: ReactNode; summary: ReactNode }) {
  return (
    <div className="space-y-5">
      {children}
      {summary}
    </div>
  );
}
