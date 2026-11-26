import { DropdownChevron } from "../../../components/DropdownChevron";
import { Check, Clock3, AlertCircle } from "lucide-react";
import { useLanguage } from "../../../context/useLanguage";
import type { ActivityDTO } from "../contracts/activityContracts";
import { activityLabel, activityStatus } from "../model/activityLabels";

export function HistoryItem({ item }: { item: ActivityDTO }) {
  const { lang } = useLanguage();
  const locale = lang === "mn" ? "mn-MN" : "en-CA";
  const Icon = item.status === "SUCCESS" ? Check : item.status === "FAILED" ? AlertCircle : Clock3;
  const title = activityLabel(item.type, lang);
  const note = item.description && item.description !== item.type && item.description !== "EwadadL_CHANGE" ? item.description : null;
  return <details className="group">


    <summary className="flex cursor-pointer items-start gap-3 py-4 sm:gap-4">


      <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${item.status === "FAILED" ? "bg-[#f8eae4] text-[#984c39]" : "bg-[#eee9da] text-[#7d6a32]"}`}>
        <Icon size={16} aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-[#27301d]">
          {title}
        </span>
        <span className="mt-1.5 block text-xs text-[#667056]">
          {activityStatus(item.status, lang)}
        </span>
      </span>

      <time dateTime={item.createdAt} className="shrink-0 text-right text-xs leading-5 text-[#667056]">
        <span className="block">
          {new Date(item.createdAt).toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" })}
        </span>
        <span className="block">
          {new Date(item.createdAt).toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" })}
        </span>
      </time>

      <DropdownChevron className="text-[#667056] group-open:rotate-180" />

    </summary>

    <div className="workspace-detail mb-4 ml-12 rounded-lg bg-[#f5f1e6] p-4 text-xs leading-6 text-[#667056] sm:ml-13">


      {note && <p className="mb-3 whitespace-pre-line break-words text-sm text-[#27301d]">
        {note}
      </p>}

      <dl className="grid gap-2 sm:grid-cols-[8rem_minmax(0,1fr)]">


        <dt>
          {lang === "mn" ? "Бүртгэсэн цаг" : "Recorded at"}
        </dt>
        <dd>
          {new Date(item.createdAt).toLocaleString(locale, { dateStyle: "long", timeStyle: "long" })}
        </dd>

        <dt>
          {lang === "mn" ? "Үйлдлийн ID" : "Activity reference"}
        </dt>
        <dd className="break-all font-mono">
          {item.id}
        </dd>

      </dl>

    </div>

  </details>;
}
