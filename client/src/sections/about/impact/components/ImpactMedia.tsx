import { memo, useState } from "react";
import { Play } from "lucide-react";

/** Shared photo frame reserves space; only the opening image loads eagerly. */
export const GalleryPhoto = memo(function GalleryPhoto({ src, alt, priority = false, position }: {
  src: string; alt: string; priority?: boolean; position?: string;
}) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  return (
    <div className="impact-photo">
      {failedSource !== src ? <img src={src} alt={alt} loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"} decoding="async"
        style={position ? { objectPosition: position } : undefined}
        onError={() => setFailedSource(src)} /> : <span className="impact-photo-fallback">{alt}</span>}
    </div>
  );
});

/** YouTube is mounted only after an intentional play action, not while scrolling. */
export const ImpactVideo = memo(function ImpactVideo({ youtubeUrl, title }: {
  youtubeUrl?: string; title: string;
}) {
  const [playing, setPlaying] = useState(false);
  const videoId = youtubeUrl ? getYouTubeVideoId(youtubeUrl) : null;
  if (!videoId) return null;
  return (
    <div className="impact-video">
      {playing ? <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title={title} className="impact-video-frame" ref={(node) => { node?.focus(); }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> :
        <button type="button" className="impact-video-play" onClick={() => setPlaying(true)} aria-label={title}>
          <GalleryPhoto src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt="" />
          <span className="impact-play-icon"><Play size={28} fill="currentColor" aria-hidden="true" /></span>
          <span className="impact-video-caption">{title}</span>
        </button>}
    </div>
  );
});

function getYouTubeVideoId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be" || parsed.hostname === "www.youtu.be") {
      return parsed.pathname.slice(1).split("/")[0] ?? "";
    }

    if (parsed.hostname === "youtube.com" || parsed.hostname === "www.youtube.com") {
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/embed/")[1]?.split("/")[0] ?? "";
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/shorts/")[1]?.split("/")[0] ?? "";
      }
      return parsed.searchParams.get("v") ?? "";
    }

    return "";
  } catch {
    return "";
  }
}
