import { useState, type ImgHTMLAttributes } from "react";
import { ImageOff } from "lucide-react";
import type { Lang } from "../../context/language";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "onError" | "src"> & { src?: string; lang: Lang };
export default function InitiativeImage({ src, lang, alt = "", className = "", ...props }: Props) {
  const [failedSource, setFailedSource] = useState<string>();
  if (!src || failedSource === src) return <div role="img" aria-label={lang === "mn" ? "Зураг байхгүй" : "No image"}
    className={`flex items-center justify-center bg-[#eee8da] text-[#827044] ${className}`}>
    <span className="flex flex-col items-center gap-2 p-2 text-center text-xs"><ImageOff aria-hidden="true" size={22} strokeWidth={1.25} />{lang === "mn" ? "Зураг байхгүй" : "No image"}</span>
  </div>;
  return <img {...props} src={src} alt={alt} className={className} onError={() => setFailedSource(src)} />;
}
