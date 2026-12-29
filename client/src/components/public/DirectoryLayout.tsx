import ornament from "../../sections/about/shared/assets/ornaments/ornament.svg";
import "./directory.css";
import type { ReactNode } from "react";
import DirectoryBackground from "./DirectoryBackground";

export default function DirectoryLayout({ title, children, aside }: {
  title: string; children: ReactNode; aside: ReactNode;
}) {
  return <main className="relative isolate min-h-screen overflow-x-clip bg-[#303824] px-4 pt-28 text-[#303824] sm:px-7 sm:pt-32 pb-6 sm:pb-8">
    <DirectoryBackground />
    <div className="mx-auto max-w-7xl">
      <header className="relative grid min-h-16 place-items-center overflow-hidden sm:min-h-24">
        <h1 className="directory-title">{title}</h1>
        <img src={ornament} alt="" width={160} height={160}
          className="absolute bottom-0 left-0 w-14 translate-y-1/4 opacity-50 sm:w-24 sm:opacity-80 lg:left-9 lg:w-36" />
      </header>
      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-x-4 xl:grid-cols-[minmax(0,1fr)_24rem] xl:gap-x-6">
        <div className="min-w-0 bg-[#fffaf0] p-4 sm:p-8 lg:p-9">{children}</div>
        <aside className="directory-sidebar min-w-0 space-y-8 border-t border-[#303824]/10 bg-[#f5efdf] p-4 sm:p-8 lg:mt-14 lg:border-l lg:border-t-0 lg:p-6 xl:p-8">{aside}</aside>
      </div>
      <div aria-hidden="true" className="relative h-16 overflow-hidden sm:h-24">
        <img src={ornament} alt="" width={160} height={160} className="absolute top-0 right-4 w-24 -translate-y-1/4 opacity-80 sm:right-9 sm:w-36" />
      </div>
    </div>
  </main>;
}
