import { DropdownChevron } from "../../../components/DropdownChevron";
import { useLanguage } from "../../../context/useLanguage";
import type { ActivityDTO } from "../contracts/activityContracts";
import { activityStatus, activityStatusClass, activityType } from "../model/activityLabels";

export function HistoryItem({ item, accordionName }: { item: ActivityDTO; accordionName: string }) {
  const { lang } = useLanguage();
  const locale = lang === "mn" ? "mn-MN" : "en-CA";
  const date = new Date(item.createdAt);
  return <details name={accordionName} className="group">
    <summary className="flex cursor-pointer items-center gap-3 py-4 sm:gap-4">
      <span className="min-w-0 flex-1">
        <span className="block break-words text-sm font-semibold leading-6 text-[#27301d]">{activityType(item.type, lang)}</span>
        <time dateTime={item.createdAt} className="mt-1 block text-xs leading-5 text-[#667056]">
          {date.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" })} · {date.toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" })}
        </time>
      </span>
      <span className={`max-w-[50%] px-2.5 py-1 text-center text-xs font-medium ${activityStatusClass(item.status)}`}>
        {activityStatus(item.status, lang)}
      </span>
      <DropdownChevron className="text-[#667056] group-open:rotate-180" />
    </summary>
    <div className="workspace-detail mb-4 bg-[#f5f1e6] p-4 text-xs leading-6 text-[#667056]">
      <p className="mb-3 whitespace-pre-line break-words text-sm text-[#27301d]">
        {item.description?.trim() || (lang === "mn" ? "Үйлдлийн тайлбар байхгүй" : "Activity description unavailable")}
      </p>
      <dl className="grid gap-x-3 gap-y-2 sm:grid-cols-[8rem_minmax(0,1fr)]">
        <dt>{lang === "mn" ? "Бүртгэсэн цаг" : "Recorded at"}</dt>
        <dd>{date.toLocaleString(locale, { dateStyle: "long", timeStyle: "long" })}</dd>
        <dt>{lang === "mn" ? "Үйлдлийн ID" : "Activity reference"}</dt>
        <dd className="break-all font-mono">{item.id}</dd>
      </dl>
    </div>
  </details>;
}
