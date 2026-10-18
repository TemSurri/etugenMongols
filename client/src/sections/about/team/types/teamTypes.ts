import type { Lang } from "../../../../context/language";

export type { Lang };
export interface TeamMember {
  id: string;
  name: {
    givenName: string;
    familyName: string | null;
    mn: string;
    fullName?: Partial<Record<Lang, string>>;
  };
  role: Record<Lang, string>;
  biography: Record<Lang, string>;
  images: {
    default: string;
    hover: string;
  };
  imagePosition?: string;
}
