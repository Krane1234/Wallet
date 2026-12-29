"use client";

import { Suspense, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { isClientAuthenticated } from "@/lib/clientAuth";

interface DashboardAuthGuardProps {
  children: ReactNode;
}

/**
 * Client-side route guard for static GitHub Pages demo hosting.
 * Redirects unauthenticated visitors back to "/" and wraps children in Suspense
 * so pages calling useSearchParams() work cleanly under Next.js static export.
 */
export function DashboardAuthGuard({ children }: DashboardAuthGuardProps) {
  const router = useRouter();
  const [status, setStatus] = useState<"checking" | "allowed">("checking");

  useEffect(() => {
    if (!isClientAuthenticated()) {
      router.replace("/");
      return;
    }
    setStatus("allowed");
  }, [router]);

  if (status !== "allowed") {
    return (
      <div
        className="flex min-h-screen items-center justify-center bg-[#1c1c1e] text-sm text-slate-300"
        role="status"
        aria-live="polite"
      >
        Loading account dashboard…
      </div>
    );
  }

  return <Suspense fallback={null}>{children}</Suspense>;
}
