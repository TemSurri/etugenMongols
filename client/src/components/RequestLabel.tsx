type Props = {
  idle: string;
  pending: string;
  busy: boolean;
  success?: string;
};

// Keep the size of the longest label, but expose only the current text.
export function RequestLabel({ idle, pending, busy, success }: Props) {
  const state = busy ? "pending" : success ? "success" : "idle";
  return <span className="request-label" aria-live="polite" aria-atomic="true">
    <span aria-hidden="true">{idle}</span>
    <span aria-hidden="true">{pending}</span>
    <span key={state} className="request-swap">
      <span className={busy ? "request-shimmer" : undefined}>{busy ? pending : success || idle}</span>
    </span>
  </span>;
}

export function DetailSkeleton({ label, checkout = false }: { label: string; checkout?: boolean }) {
  return <div role="status" className={checkout ? "space-y-6" : "mx-auto flex min-h-[620px] max-w-7xl flex-col justify-center gap-5 px-6 pt-20"}>
    <span className="request-shimmer w-fit text-sm font-medium text-[#505b41]">{label}</span>
    <div className="workspace-skeleton h-10 w-2/3 max-w-lg"/>
    <div className="workspace-skeleton h-5 w-1/2 max-w-sm"/>
    {checkout && <div className="grid gap-5 sm:grid-cols-2">
      {[0,1,2,3].map(i => <div key={i} className="space-y-2">
        <div className="workspace-skeleton h-4 w-24"/><div className="workspace-skeleton h-12"/>
      </div>)}
    </div>}
    <div className="workspace-skeleton h-12 w-36"/>
  </div>;
}
