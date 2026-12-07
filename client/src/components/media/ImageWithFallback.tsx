import { useState, type ImgHTMLAttributes } from "react";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "onError" | "src"> & { src?: string; fallbackSrc: string };

export default function ImageWithFallback({ src, fallbackSrc, alt = "", className, ...props }: Props) {
  const [failure, setFailure] = useState<{ source?: string; fallbackFailed: boolean } | null>(null);
  const failed = failure !== null && failure.source === src;
  const source = !src || failed ? fallbackSrc : src;
  if (failed && failure.fallbackFailed) {
    return <span aria-hidden="true" className={`block ${className ?? ""}`} style={{ ...props.style, backgroundColor: "#e7e1d3" }} />;
  }
  return <img {...props} src={source} alt={source === src ? alt : ""} className={className}
    onError={() => setFailure({ source: src, fallbackFailed: source === fallbackSrc })} />;
}
