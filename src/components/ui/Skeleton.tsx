interface SkeletonProps {
  className?: string;
}

/**
 * Animated loading placeholder block. Use inside a container with `role="status"`
 * so screen readers announce loading states cleanly.
 */
export function Skeleton({ className = "h-4 w-full" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-slate-200 ${className}`.trim()}
    />
  );
}

/**
 * Loading skeleton matching the layout of a banking account summary card.
 */
export function AccountCardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading account summary"
      className="rounded-xl border border-border-default bg-surface-card p-5 shadow-xs"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-24" />
          <Skeleton className="h-5 w-36" />
        </div>
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
      <div className="mt-6 space-y-2">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-3.5 w-28" />
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
}

/**
 * Loading skeleton matching a single transaction list row.
 */
export function TransactionRowSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading transaction"
      className="flex items-center justify-between gap-4 border-b border-border-default py-3.5 last:border-b-0"
    >
      <div className="flex items-center gap-3">
        <Skeleton className="h-9 w-9 rounded-full" />
        <div className="space-y-1.5">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      <Skeleton className="h-4 w-20" />
      <span className="sr-only">Loading...</span>
    </div>
  );
}
