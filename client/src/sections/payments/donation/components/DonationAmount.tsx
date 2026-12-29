import { memo } from "react";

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

function DonationAmount({
  copy,
  amount,
  numericAmount,
  error,
  onAmountChange,
  onQuickAmountSelect,
}: DonationAmountProps) {
  return (
    <section className="bg-white p-4 shadow-[0_1px_3px_rgba(48,56,36,0.08),0_4px_12px_rgba(48,56,36,0.04)] sm:p-5">
      <label htmlFor="donation-amount" className="block text-lg font-semibold">
        {copy.amountLabel}
      </label>

      <p
        className="
          mt-1.5
          text-xs
          leading-5
          text-[#59604d]
        "
      >
        {copy.amountDescription}
      </p>

      <div
        className={`
          mt-3
          flex
          overflow-hidden
          border
          bg-white
          transition-colors
          duration-150

          ${
            error
              ? "border-red-700/60"
              : "border-[#303824]/20 focus-within:border-[#303824]/55"
          }
        `}
      >
        <div
          className="
            flex
            items-center
            border-r
            border-[#303824]/15
            px-4
            text-sm
            text-[#59604d]
          "
        >
          $
        </div>

        <input
          id="donation-amount"
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={(event) => onAmountChange(event.target.value)}
          placeholder={copy.amountPlaceholder}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? "donation-amount-error" : undefined}
          className="
            min-w-0
            flex-1
            bg-transparent
            px-4
            py-3.5
            text-sm
            text-[#303824]
            outline-none
            placeholder:text-[#8b907f]
          "
        />

        <div
          className="
            flex
            items-center
            px-4
            text-xs
            font-medium
            text-[#8b907f]
          "
        >
          CAD
        </div>
      </div>

      {error && (
        <p
          id="donation-amount-error"
          role="alert"
          className="
            mt-2
            text-sm
            font-medium
            text-red-700
          "
        >
          {error}
        </p>
      )}

      <div
        className="
          mt-3
          grid
          grid-cols-2
          gap-2
          sm:grid-cols-4
        "
      >
        {QUICK_AMOUNTS.map((value) => {
          const selected = numericAmount === value;

          return (
            <button
              key={value}
              type="button"
              onClick={() => onQuickAmountSelect(value)}
              className={`
                  min-h-11
                  border
                  px-4
                  py-3
                  text-sm
                  font-medium
                  transition-all
                  duration-150

                  ${
                    selected
                      ? "border-[#303824] bg-[#303824] text-[#fffaf0]"
                      : "border-[#303824]/20 bg-transparent text-[#303824] hover:border-[#303824]/45 hover:bg-[#303824]/[0.025]"
                  }
                `}
            >
              ${value}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default memo(DonationAmount);
