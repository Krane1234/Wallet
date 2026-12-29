import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface-canvas px-4 py-12">
      <section className="w-full max-w-md rounded-xl border border-border-default bg-surface-card p-8 text-center shadow-sm">
        <p className="text-sm font-semibold tracking-wide text-brand-blue uppercase">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-text-primary">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
        >
          Back to home
        </Link>
      </section>
    </main>
  );
}
