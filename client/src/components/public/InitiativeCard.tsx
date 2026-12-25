import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import InitiativeImage from "../media/InitiativeImage";
import type { Lang } from "../../context/language";
import { usePublicEntrance } from "./usePublicEntrance";

export default function InitiativeCard({ image, lang, alt, index = 0, href, children }: {
  image: string | undefined; lang: Lang; alt: string; index?: number; href: string; children: ReactNode;
}) {
  const entrance = usePublicEntrance();
  return <motion.article {...entrance} className="min-w-0 overflow-hidden border-2 border-[#977947] bg-[#303824] text-[#fffaf0]">
    <Link to={href} className="group flex flex-col focus-visible:outline-offset-[-4px]">
      <div className="program-cover aspect-video overflow-hidden">
        {image && <InitiativeImage src={image} lang={lang} alt={alt} width={800} height={450}
          loading={index === 0 ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />}
      </div>
      <div className="relative isolate flex grow shrink-0 flex-col justify-between gap-3 overflow-hidden p-4">
        {image && <span aria-hidden="true" className="directory-cover-tint" style={{ backgroundImage: `url("${image}")` }} />}
        {children}
      </div>
    </Link>
  </motion.article>;
}
