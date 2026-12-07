import type { ReactNode } from "react";
export { WorkspaceDialog as AdminDialog } from "../../../components/workspace/WorkspaceDialog";

export function Notice({ children, error = false }: { children: ReactNode; error?: boolean }) {
  return <p role={error ? "alert" : "status"} className={`rounded-lg border px-4 py-3 text-sm leading-6 ${error ? "border-red-200 bg-red-50 text-[#8b4a42]" : "border-[#9a7b26]/20 bg-[#f6efdf] text-[#4e593c]"}`}>
    {children}
  </p>;
}
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block min-w-0">
    <span className="mb-1.5 block text-xs font-semibold text-[#59604d]">
      {label}
    </span>
    {children}
  </label>;
}
export function Badge({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${active ? "bg-[#e7eddc] text-[#3b5128]" : "bg-[#eee8da] text-[#6b604a]"}`}>
    {children}
  </span>;
}
