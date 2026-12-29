import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import type { Transaction } from "@/types/banking";
import { formatUsd } from "@/lib/money";

interface TransactionRowProps {
  transaction: Transaction;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * A single transaction row for the history list.
 * Uses a downward green arrow for incoming funds and an upward arrow for outgoing funds.
 */
export function TransactionRow({ transaction: t }: TransactionRowProps) {
  const isCredit = t.type === "credit";
  const displayAmount = isCredit ? t.amountCents : -t.amountCents;

  return (
    <li className="flex items-center gap-3 py-3 px-4 hover:bg-slate-50 transition-colors rounded-lg">
      {/* Direction icon */}
      <span
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isCredit
            ? "bg-[#e2f0e4] text-[#3d7a45]"
            : "bg-slate-100 text-[#4b5563]"
        }`}
        aria-hidden="true"
      >
        {isCredit ? (
          <ArrowDownToLine
            className="h-[18px] w-[18px]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        ) : (
          <ArrowUpFromLine
            className="h-[18px] w-[18px]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        )}
      </span>

      {/* Description + date */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-text-primary truncate">
          {t.description}
        </p>
        <p className="text-xs text-text-secondary">
          {t.merchant} · {formatDate(t.occurredAt)}
        </p>
      </div>

      {/* Status badge (pending) */}
      {t.status === "pending" && (
        <span className="hidden sm:inline-flex shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
          Pending
        </span>
      )}

      {/* Amount */}
      <p
        className={`shrink-0 text-sm font-bold tabular-nums ${
          isCredit ? "text-[#3d7a45]" : "text-text-primary"
        }`}
      >
        {formatUsd(displayAmount, { showSign: isCredit })}
      </p>
    </li>
  );
}
