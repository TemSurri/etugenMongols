import { ArrowRight } from "lucide-react";
import { FaStripe } from "react-icons/fa";
import { RequestLabel } from "../../../../components/RequestLabel";
import type { DonationCopy } from "../types/donationTypes";

type DonationSummaryProps = {
  copy: DonationCopy;
  formattedAmount: string;
  breakdown?: string;
  showStripe?: boolean;
  submitting: boolean;
  authLoading: boolean;
  error: string | null;
};

export default function DonationSummary({ copy, formattedAmount, breakdown, showStripe = true, submitting, authLoading, error }: DonationSummaryProps) {
  return (
    <section>
      {breakdown && <p className="mb-2 text-sm text-[#59604d]">{breakdown}</p>}
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-lg font-bold">
        <h2>{copy.total}</h2>
        <span aria-live="polite" className="tabular-nums">{formattedAmount} <span className="text-sm">CAD</span></span>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-red-800">{error}</p>}
      <button type="submit" disabled={submitting || authLoading}
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#303824] px-2 py-3 text-sm font-semibold text-[#fffaf0] transition-colors hover:bg-[#242a1b] disabled:cursor-wait disabled:opacity-60">
        <RequestLabel busy={submitting} pending={copy.processing} idle={copy.checkout} />
        <ArrowRight size={17} aria-hidden="true" />
      </button>
      {showStripe && (
        <div role="img" aria-label="Powered by Stripe" className="mt-3 flex items-center justify-center gap-1 text-xs font-medium text-[#59604d]">
          Powered by <FaStripe aria-hidden="true" className="h-8 w-10" />
        </div>
      )}
    </section>
  );
}
