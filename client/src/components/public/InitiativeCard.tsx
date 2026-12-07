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
  return <motion.article {...entrance} className="w-full max-w-sm min-w-0 overflow-hidden border border-[#303824]/15 bg-white/60">
    <Link to={href} className="block transition-colors duration-300 hover:bg-[#fffdf5] focus-visible:outline-offset-[-3px]">
    <div className="aspect-[16/9] overflow-hidden bg-[#e7e1d3]">
      <InitiativeImage src={image} lang={lang} alt={alt} width={800} height={450}
        loading={index === 0 ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover" />
    </div>
    <div className="space-y-2 p-4">{children}</div>
    </Link>
  </motion.article>;
}
