import type { ReactNode } from "react";
import Footer from "../../components/navigation/SiteFooter";
import Header from "../../components/navigation/SiteHeader";
import { WorkspaceShell } from "../../components/workspace/WorkspaceShell";
import { useLanguage } from "../../context/useLanguage";

type CheckoutPageProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function CheckoutPage({ children, ...header }: CheckoutPageProps) {
  const { lang, setLang } = useLanguage();
  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main>
        <WorkspaceShell {...header}>
          <div className="workspace-panel p-4 sm:p-7 [overflow-wrap:anywhere]">
            {children}
          </div>
        </WorkspaceShell>
      </main>
      <Footer />
    </>
  );
}

type CheckoutLayoutProps = {
  account: ReactNode;
  children: ReactNode;
  summary: ReactNode;
};

export function CheckoutLayout({ account, children, summary }: CheckoutLayoutProps) {
  return (
    <>
      {account}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8">
        <div className="min-w-0">{children}</div>
        <div className="min-w-0 border-t-2 border-[#c5a359] bg-[#f4efdf] p-4 sm:p-6 lg:sticky lg:top-28">
          {summary}
        </div>
      </div>
    </>
  );
}
