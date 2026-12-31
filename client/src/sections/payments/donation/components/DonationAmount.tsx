import { memo, useState } from "react";
import { checkoutInput, checkoutInset } from "../../CheckoutLayout";
import type { DonationCopy } from "../types/donationTypes";

type DonationAmountProps = {
  copy: DonationCopy;
  amount: string;
  numericAmount: number;
  error: string | null;
  onAmountChange: (value: string) => void;
  onQuickAmountSelect: (value: number) => void;
};

const QUICK_AMOUNTS = [25, 50, 100, 250] as const;
const option = "min-h-11 rounded-sm border border-[#303824]/25 text-sm font-semibold transition-colors hover:border-[#303824] aria-pressed:border-[#303824] aria-pressed:bg-[#303824] aria-pressed:text-[#fffaf0]";

function DonationAmount({ copy, amount, numericAmount, error, onAmountChange, onQuickAmountSelect }: DonationAmountProps) {
  const [custom, setCustom] = useState(false);

  return (
    <section aria-labelledby="amount-title" className={checkoutInset}>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 id="amount-title" className="text-lg font-semibold">{copy.amountLabel}</h2>
        <span className="text-xs font-medium">CAD</span>
      </div>
      <div className="grid grid-cols-5 gap-1 sm:gap-2">
        {QUICK_AMOUNTS.map(value => (
          <button key={value} type="button" className={option}
            aria-pressed={!custom && numericAmount === value}
            onClick={() => { setCustom(false); onQuickAmountSelect(value); }}>
            ${value}
          </button>
        ))}
        <button type="button" className={option} aria-pressed={custom}
          onClick={() => {
            if (!custom) {
              setCustom(true);
              onAmountChange("");
            }
            requestAnimationFrame(() => document.getElementById("donation-amount")?.focus());
          }}>
          {copy.otherAmount}
        </button>
      </div>
      {custom && (
        <input id="donation-amount" type="text" inputMode="decimal" value={amount}
          onChange={event => onAmountChange(event.target.value)}
          aria-label={copy.amountLabel + " (CAD)"} placeholder={copy.amountPlaceholder}
          aria-invalid={!!error} aria-describedby={error ? "donation-amount-error" : undefined}
          className={checkoutInput} />
      )}
      {error && <p id="donation-amount-error" role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </section>
  );
}

export default memo(DonationAmount);
