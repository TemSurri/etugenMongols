import { useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { siteMedia } from "../../media/siteMedia";
import type { Lang } from "../../context/language";

export function WorkspaceShell({ title, description, actions, children, wide = false }: { title: string; description?: string; actions?: ReactNode; children: ReactNode; wide?: boolean }) {
  const { pathname } = useLocation();
  return <div className="workspace relative isolate min-h-screen bg-[#26301f] text-[#27301d]">

    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">

      <img src={siteMedia.homeSlideshow[0]} alt="" fetchPriority="high" className="h-full w-full object-cover object-center" />

      <div className="absolute inset-0 bg-[#182010]/65" />

      <div className="absolute inset-0 bg-linear-to-b from-[#182010]/15 to-[#182010]/65" />

    </div>

    <div key={pathname} className={`workspace-entry mx-auto px-4 pb-16 pt-28 sm:px-7 sm:pt-32 ${wide ? "max-w-7xl" : "max-w-5xl"}`}>

      <header className="mb-6 flex flex-wrap items-end justify-between gap-5 py-3 sm:mb-8">

        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e0c779]">Etugen Mongols</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          {description && <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">
            {description}
          </p>}
        </div>

        {actions && <div className="flex flex-wrap gap-2">
          {actions}
        </div>}

      </header>

      {children}

    </div>

  </div>;
}

export function WorkspaceSkeleton({ rows = 4 }: { rows?: number }) {
  return <div aria-hidden="true" className="workspace-panel space-y-5 p-5 sm:p-7">

    <div className="flex justify-between gap-4">
      <div className="workspace-skeleton h-6 w-40" />
      <div className="workspace-skeleton h-9 w-24" />
    </div>

    {Array.from({ length: rows }, (_, index) => <div key={index} className="flex min-h-20 items-center gap-4 border-t border-[#27301d]/8 pt-4">
      <div className="workspace-skeleton h-10 w-10 shrink-0 rounded-full" />
      <div className="flex-1 space-y-3">
        <div className="workspace-skeleton h-3 w-2/3 max-w-64" />
        <div className="workspace-skeleton h-3 w-1/2 max-w-40" />
      </div>
      <div className="workspace-skeleton h-6 w-16" />
    </div>)}

  </div>;
}

export function SessionState({ lang, error, retry }: { lang: Lang; error: boolean; retry: () => Promise<void> }) {
  return error ? <div role="alert" className="workspace-panel p-7">
    <h2 className="font-semibold">
      {lang === "mn" ? "Нэвтрэх мэдээллийг шалгаж чадсангүй" : "We couldn’t check your session"}
    </h2>
    <p className="mt-2 text-sm text-[#667056]">
      {lang === "mn" ? "Холболтоо шалгаад дахин оролдоно уу." : "Check your connection and try again."}
    </p>
    <button className="workspace-button mt-5" onClick={() => void retry()}>
      {lang === "mn" ? "Дахин оролдох" : "Try again"}
    </button>
  </div> : <div role="status">
    <span className="sr-only">
      {lang === "mn" ? "Ачаалж байна…" : "Loading…"}
    </span>
    <WorkspaceSkeleton />
  </div>;
}
