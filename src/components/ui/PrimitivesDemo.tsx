"use client";

import { useState } from "react";
import { DollarSign, Search } from "lucide-react";
import { parseUsdInputToCents, formatUsd } from "@/lib/money";
import { Input } from "./Input";
import { ErrorState } from "./ErrorState";

/**
 * Interactive client-only section for testing the Input validation feedback
 * and ErrorState retry behavior on the Step 2 showcase page.
 */
export function PrimitivesDemo() {
  const [amountInput, setAmountInput] = useState("250.00");
  const [retryCount, setRetryCount] = useState(0);

  const parsed = parseUsdInputToCents(amountInput);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="space-y-4 rounded-xl border border-border-default bg-surface-card p-5 shadow-xs">
        <h3 className="text-sm font-semibold text-text-primary">
          Accessible Inputs
        </h3>
        <Input
          label="Transfer amount (USD)"
          value={amountInput}
          onChange={(event) => setAmountInput(event.target.value)}
          leftAdornment={<DollarSign className="h-4 w-4" />}
          placeholder="0.00"
          hint={
            parsed.ok
              ? `Parsed safely as ${parsed.cents} cents (${formatUsd(parsed.cents)})`
              : undefined
          }
          error={parsed.ok ? undefined : parsed.error}
        />
        <Input
          label="Search transactions"
          type="search"
          placeholder="Search merchants or categories..."
          leftAdornment={<Search className="h-4 w-4" />}
          hideLabel
          hint="Try entering letters or 3 decimals above to preview the error state."
        />
        <Input
          label="Routing number (error example)"
          defaultValue="1234"
          readOnly
          error="Routing numbers must contain exactly 9 digits."
        />
      </div>

      <div className="space-y-4 rounded-xl border border-border-default bg-surface-card p-5 shadow-xs">
        <h3 className="text-sm font-semibold text-text-primary">
          Inline Error State
        </h3>
        <ErrorState
          title="Connection interrupted"
          message={
            retryCount === 0
              ? "We could not refresh your latest account balances. Please try again."
              : `Retry clicked ${retryCount} time${retryCount === 1 ? "" : "s"}. In Step 6+, this will re-fetch from the banking service.`
          }
          onRetry={() => setRetryCount((count) => count + 1)}
        />
      </div>
    </div>
  );
}
