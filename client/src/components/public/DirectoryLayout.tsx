import ornament from "../../sections/about/shared/assets/ornaments/ornament.svg";
import "./directory.css";
import type { ReactNode } from "react";
import DirectoryBackground from "./DirectoryBackground";
import { motion } from "framer-motion";
import { usePublicEntrance } from "./usePublicEntrance";

export default function DirectoryLayout({ title, children, aside }: {
  title: string; children: ReactNode; aside: ReactNode;
}) {
  const entrance = usePublicEntrance();
  return <main className="relative isolate min-h-screen overflow-x-clip bg-[#303824] px-4 pb-14 pt-28 text-[#303824] sm:px-7 sm:pt-32 lg:pb-20">
    <DirectoryBackground />
    <div className="mx-auto max-w-7xl">
      <motion.header {...entrance} className="mb-6 py-3 text-[#fffaf0] sm:mb-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      </motion.header>
      <div className="grid min-w-0 bg-[#fffaf0] lg:grid-cols-[minmax(0,1fr)_21rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="min-w-0 p-4 sm:p-8 lg:p-9">{children}</div>
        <aside className="min-w-0 space-y-8 border-t border-[#303824]/10 bg-[#f5efdf] p-4 sm:p-8 lg:border-l lg:border-t-0 lg:p-6 xl:p-8">{aside}</aside>
      </div>
      <div aria-hidden="true" className="flex justify-center px-6 pt-10 sm:pt-14">
        <img src={ornament} alt="" width={160} height={160} className="h-28 w-28 object-contain opacity-40 sm:h-36 sm:w-36" />
      </div>
    </div>
  </main>;
}
