import { siteMedia } from "../../../../media/siteMedia";

export const aboutMedia = {
  story: {
    community: "/images/site/story/community.webp",
    culture: "/images/site/story/culture.webp",
    founding: "/images/site/story/group.webp",
    children: "/images/site/story/children.webp",
    landing: siteMedia.landing,
  },
  // Edit the opening photo independently of the gallery cards (local path or URL).
  impactHero: { src: "/images/site/impact/culture/2.webp" },
  impact: {
    landing: ["/landingpage.webp"],
    archery: [
      "/images/site/impact/archery/1.webp",
      "/images/site/impact/archery/2.webp",
      "/images/site/impact/archery/3.webp",
      "/images/site/impact/archery/4.webp",
    ],
    wrestling: [
      "/images/site/impact/wrestling/1.webp",
      "/images/site/impact/wrestling/2.webp",
      "/images/site/impact/wrestling/3.webp",
      "/images/site/impact/wrestling/4.webp",
    ],
    stories: [
      "/images/site/impact/culture/1.webp",
      "/images/site/impact/culture/2.webp",
      "/images/site/impact/culture/3.webp",
      "/images/site/impact/culture/4.webp",
    ],
    dance: [
      "/images/site/impact/dance/1.webp",
      "/images/site/impact/dance/2.webp",
      "/images/site/impact/dance/3.webp",
    ],
    stampedeNaadam: [
      "/images/site/impact/stampede/1.png",
      
    ],
    performanceCover: ["https://i.ytimg.com/vi/NcmXN1s5kS8/hqdefault.jpg"],
    youthCulture: [
      "/images/site/impact/youth/1.webp",
    ],
  },
  teamPlaceholder: siteMedia.landing,
} as const;
