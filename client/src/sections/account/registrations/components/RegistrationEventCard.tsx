import ImageWithFallback from "../../../../components/media/ImageWithFallback";
import { siteMedia } from "../../../../media/siteMedia";
import { initiativeCoverUrl, initiativeCoverAlt } from "../../../initiatives/images";
import { DropdownChevron } from "../../../../components/DropdownChevron";
import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import type { Lang } from "../../../../context/language";
import type { Initiative } from "../../../initiatives/contracts";
import { formatDates, formatSession, initiativeTitle } from "../../../initiatives/format";
import type { Registration } from "../../../registrations/contracts";

export function RegistrationEventCard({ registrations, initiative, lang }: { registrations: Registration[]; initiative?: Initiative; lang: Lang }) {
  const t = (en: string, mn: string) => lang === "mn" ? mn : en;
  const program = initiative?.type === "PROGRAM";
  return <article className="data-reveal overflow-hidden rounded-xl border border-[#27301d]/15 bg-white text-[#27301d]">

    <div className="flex items-start gap-4 border-b border-[#27301d]/10 bg-[#f7f4eb] p-4 sm:p-5">

      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#eae3cf] text-[#9a7b26]">
        {initiative?.coverImage ? <ImageWithFallback src={initiativeCoverUrl(initiative.coverImage)} fallbackSrc={siteMedia.landing} alt={initiativeCoverAlt(initiative, lang)} className="h-full w-full object-cover" loading="lazy" /> : <CalendarDays size={23} aria-hidden="true" />}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-base font-semibold">
          {initiative ? initiativeTitle(initiative, lang) : t("Initiative registration", "Санаачилгын бүртгэл")}
        </h3>

        <div className="mt-1 min-h-12 text-xs leading-6 text-[#667056]">
          {initiative ? <><p>
            {formatDates(initiative.dates, lang)}
          </p><p>
              {[formatSession(initiative.startTime, initiative.endTime, lang), initiative.location].filter(Boolean).join(" · ")}
            </p></> : <p>
            {t("Initiative details are currently unavailable. Your registration is shown below.", "Санаачилгын мэдээлэл одоогоор харагдахгүй байна. Таны бүртгэл доор харагдана.")}
          </p>}
        </div>

        {initiative && <Link className="inline-block text-xs font-medium text-[#8b712e] underline underline-offset-4" to={`/${program ? "programs" : "events"}/${initiative.slug}`}>
          {program ? t("View program", "Хөтөлбөрийг харах") : t("View event", "Арга хэмжээг харах")}
        </Link>}

      </div>

    </div>

    <div className="divide-y divide-[#27301d]/10">
      {registrations.map(record => <details key={record.id} className="group">

        <summary className="flex cursor-pointer flex-wrap items-center gap-3 p-4 sm:p-5">

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{record.firstName} {record.lastName}</p>
            <p className="mt-1 text-xs text-[#667056]">{record.registrantCount} {t("participants", "оролцогч")} · {new Date(record.createdAt).toLocaleDateString(lang === "mn" ? "mn-MN" : "en-CA")}</p>
          </div>

          <span className={`rounded-full px-2.5 py-1 text-xs ${record.status === "REGISTERED" ? "bg-[#e7eddc] text-[#3b5128]" : "bg-[#eee8da] text-[#6b604a]"}`}>
            {record.status === "REGISTERED" ? t("Registered", "Бүртгэлтэй") : t("Cancelled", "Цуцалсан")}
          </span>

          <DropdownChevron className="text-[#667056] group-open:rotate-180" />

        </summary>

        <div className="workspace-detail border-t border-[#27301d]/10 bg-[#fcfaf4] px-4 pb-5 pt-4 sm:px-5">

          <p className="text-xs font-semibold text-[#9a7b26]">
            {t("Payee", "Төлбөр төлөгч")}
          </p>
          <p className="mt-1 text-sm">{record.firstName} {record.lastName}</p>
          <p className="break-all text-sm text-[#667056]">
            {record.email}
          </p>

          <p className="mt-4 text-xs font-semibold text-[#9a7b26]">
            {t("Participants", "Оролцогчид")}
          </p>

          <ul className="mt-1 divide-y divide-[#27301d]/10">
            {record.registrants.map((person, index) => <li key={index} className="flex flex-col justify-between gap-1 py-2 text-sm sm:flex-row">
              <span>{person.firstName} {person.lastName}</span>
              {person.email && <span className="break-all text-[#667056]">
                {person.email}
              </span>}
            </li>)}
          </ul>

          <p className="mt-3 break-all font-mono text-[10px] text-[#667056]">{t("Registration", "Бүртгэл")}: {record.id}</p>

        </div>

      </details>)}
    </div>

  </article>;
}
