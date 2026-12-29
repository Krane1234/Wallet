"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isClientAuthenticated } from "@/lib/clientAuth";

/**
 * Redirects authenticated visitors from the public homepage back to /dashboard
 * so navigating back or revisiting "/" while signed in stays inside the session.
 */
export function HomeAuthRedirect() {
  const router = useRouter();
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    function checkSession() {
      if (isClientAuthenticated()) {
        setRedirecting(true);
        router.replace("/dashboard");
      } else {
        setRedirecting(false);
      }
    }

    checkSession();
    window.addEventListener("pageshow", checkSession);
    return () => {
      window.removeEventListener("pageshow", checkSession);
    };
  }, [router]);

  if (!redirecting) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1c1e] text-sm text-slate-300"
      role="status"
      aria-live="polite"
    >
      Returning to your dashboard…
    </div>
  );
}
