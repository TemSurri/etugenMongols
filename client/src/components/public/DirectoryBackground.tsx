import { useEffect, useState } from "react";
import { siteMedia } from "../../media/siteMedia";

const STORAGE_KEY = "directory-background";

function chooseBackground() {
  const images = siteMedia.homeSlideshow;
  let previous: string | null = null;
  try { previous = sessionStorage.getItem(STORAGE_KEY); } catch { /* Storage can be disabled. */ }
  const choices = images.filter(image => image !== previous);
  return choices[Math.floor(Math.random() * choices.length)] ?? images[0];
}

export default function DirectoryBackground() {
  // Select only on mount; searches, language changes and other rerenders keep it still.
  const [image] = useState(chooseBackground);
  useEffect(() => {
    try { sessionStorage.setItem(STORAGE_KEY, image); } catch { /* The background still works without storage. */ }
  }, [image]);
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <img src={image} alt="" width={1600} height={1067} decoding="async"
      className="absolute inset-0 h-full w-full object-cover object-top" />
    <div className="absolute inset-0 bg-[#182010]/75" />
  </div>;
}
