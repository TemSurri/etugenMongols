import type { LocalizedContent } from "../../shared/content";
export type { Lang } from "../../../../context/language";

export type TeamContent = {
  title: string;
  closeProfile: string;
  biographyTitle: string;
  foundersTitle: string;
  executiveTitle: string;
  impactButton: string;
  impactIntro: string;
};

export const teamContent = {
  en: {
    title: "Meet the Team",
    closeProfile: "Close profile",
    biographyTitle: "Biography",
    foundersTitle: "Founders",
    executiveTitle: "Executive Team",
    impactButton: "Our Impact",
    impactIntro: "See what we’ve accomplished with the support of our community.",
  },

  mn: {
    title: "Манай баг",
    closeProfile: "Танилцуулгыг хаах",
    biographyTitle: "Намтар",
    foundersTitle: "Үүсгэн байгуулагчид",
    executiveTitle: "Гүйцэтгэх баг",
    impactButton: "Бидний үр нөлөө",
    impactIntro: "Хамт олныхоо дэмжлэгээр бид юу бүтээснийг үзээрэй.",
  },
} as const satisfies LocalizedContent<TeamContent>;
