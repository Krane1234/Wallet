"use client";

import { AlertTriangle } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Root error boundary for unexpected runtime failures.
 * Displays a safe user-facing message without exposing internal stack traces.
 */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  void error;

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface-canvas px-4 py-12">
      <section
        role="alert"
        aria-labelledby="error-heading"
        className="w-full max-w-md rounded-xl border border-border-default bg-surface-card p-8 text-center shadow-sm"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange-soft text-brand-orange">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1
          id="error-heading"
          className="text-xl font-semibold text-text-primary"
        >
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          We hit an unexpected issue while loading this page. Please try again.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
        >
          Try again
        </button>
      </section>
    </main>
  );
}
