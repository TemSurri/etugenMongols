import type { Lang, TeamMember } from "../types/teamTypes";

export function teamDisplayName(name: TeamMember["name"], lang: Lang): string {
  if (name.fullName?.[lang]) return name.fullName[lang];
  if (lang === "mn") return name.familyName ? name.mn : `${name.mn} [Овог удахгүй нэмэгдэнэ]`;
  return `${name.givenName} ${name.familyName ?? "[Family name coming soon]"}`;
}
