"use client";

import { Suspense, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isClientAuthenticated } from "@/lib/clientAuth";

interface DashboardAuthGuardProps {
  children: ReactNode;
}

/**
 * Client-side route guard for static GitHub Pages demo hosting.
 * Redirects unauthenticated visitors back to "/", blocks the browser Back button
 * from returning to the public homepage while signed in on dashboard home, and
 * wraps children in Suspense so useSearchParams() works cleanly under static export.
 */
export function DashboardAuthGuard({ children }: DashboardAuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState<"checking" | "allowed">("checking");

  useEffect(() => {
    function verifySession() {
      if (!isClientAuthenticated()) {
        setStatus("checking");
        router.replace("/");
        return;
      }
      setStatus("allowed");
    }

    verifySession();
    window.addEventListener("pageshow", verifySession);
    return () => {
      window.removeEventListener("pageshow", verifySession);
    };
  }, [router]);

  useEffect(() => {
    if (status !== "allowed") return;
    const isDashboardHome =
      pathname === "/dashboard" || pathname === "/dashboard/";
    if (!isDashboardHome) return;

    const currentState =
      window.history.state && typeof window.history.state === "object"
        ? (window.history.state as Record<string, unknown>)
        : null;

    if (!currentState?.crestlineDashboardLock) {
      window.history.pushState(
        { ...(currentState ?? {}), crestlineDashboardLock: true },
        "",
        window.location.href
      );
    }

    function handlePopState() {
      if (!isClientAuthenticated()) return;
      const nextState =
        window.history.state && typeof window.history.state === "object"
          ? (window.history.state as Record<string, unknown>)
          : null;
      window.history.pushState(
        { ...(nextState ?? {}), crestlineDashboardLock: true },
        "",
        window.location.href
      );
    }

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [status, pathname]);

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
