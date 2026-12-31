import { useRef, type ReactNode } from "react";
import StableImageReveal from "../../components/media/StableImageReveal";
import "./involvementHeadings.css";

type Props = {
  heading: string;
  introduction: ReactNode;
  action: string;
  formId: string;
  photos: { topLeft: string; bottomRight: string };
  children: ReactNode;
};

export const lightAction = "inline-flex min-h-12 items-center justify-center border border-[#fffaf0] bg-[#fffaf0] px-7 py-3 text-sm font-medium text-[#303824] transition-colors duration-200 hover:bg-transparent hover:text-[#fffaf0]";

export default function InvolvementFormPage({ heading, introduction, action, formId, photos, children }: Props) {
  const formSection = useRef<HTMLElement>(null);
  function showForm() {
    formSection.current?.focus({ preventScroll: true });
    formSection.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return <main className="grid min-h-svh overflow-x-clip bg-[#303824] lg:grid-cols-2">
    <section className="involvement-intro flex items-center px-6 pb-16 pt-36 text-[#fffaf0] sm:px-8 sm:pt-40 md:px-10 lg:order-2 lg:min-h-[95svh] lg:px-14 xl:px-20">
      <div className="mx-auto w-full max-w-[620px]">
        <h1 className="involvement-title">{heading}</h1>
        <div className="mt-6 max-w-xl space-y-5 [&>p+p]:border-t [&>p+p]:border-[#fffaf0]/20 [&>p+p]:pt-5 text-[15px] leading-8 text-[#e9e2d1] md:text-base">{introduction}</div>
        <button type="button" aria-controls={formId} onClick={showForm} className={lightAction + " group mt-7 gap-3"}>
          {action}
          <svg aria-hidden="true" width="18" height="10" viewBox="0 0 18 10" fill="none"
            className="shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-y-0.5">
            <path d="M1 2L9 8L17 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
    <div className="relative min-h-[340px] overflow-hidden sm:min-h-[440px] lg:order-1">
      <StableImageReveal src={photos.topLeft} alt="" loading="eager" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
    </div>
    <section id={formId} ref={formSection} tabIndex={-1} className="involvement-wallpaper flex min-w-0 scroll-mt-24 items-center bg-[#fffaf0] px-6 py-14 text-[#303824] sm:px-8 md:px-10 lg:order-3 lg:min-h-[75svh] lg:px-14 lg:py-12 xl:px-20">
      <div className="mx-auto w-full min-w-0 max-w-[660px]">{children}</div>
    </section>
    <div className="relative min-h-[340px] overflow-hidden sm:min-h-[440px] lg:order-4">
      <StableImageReveal src={photos.bottomRight} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
    </div>
  </main>;
}
