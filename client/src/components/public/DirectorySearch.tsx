import { useId } from "react";
import { Search, X } from "lucide-react";
import type { Lang } from "../../context/language";

export default function DirectorySearch({ value, onChange, label, lang }: { value: string; onChange: (value: string) => void; label: string; lang: Lang }) {
  const id = useId();
  return <div className="w-full sm:max-w-72">
    <label htmlFor={id} className="sr-only">{label}</label>
    <div className="flex items-center gap-3 border border-[#9a7b26]/45 bg-white/80 px-3 focus-within:border-[#9a7b26] focus-within:ring-1 focus-within:ring-[#9a7b26]">
      <Search aria-hidden="true" size={18} className="shrink-0 text-[#9a7b26]" />
      <input id={id} type="search" onAnimationEnd={e => e.currentTarget.classList.remove("input-cleared")} onInput={e => e.currentTarget.classList.remove("input-cleared")} value={value} onChange={e => onChange(e.target.value)} placeholder={label} className="min-h-11 min-w-0 flex-1 bg-transparent py-2 text-base text-[#303824]" />
      {value && <button type="button" onClick={() => {
        const input = document.getElementById(id);
        onChange("");
        input?.focus();
        input?.classList.add("input-cleared");
      }} aria-label={lang === "mn" ? "Хайлтыг цэвэрлэх" : "Clear search"} className="flex h-11 w-11 shrink-0 items-center justify-center text-[#7d6324]"><X size={18} /></button>}
    </div>
  </div>;
}
