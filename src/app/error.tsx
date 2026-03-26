"use client";

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container-shell flex min-h-screen items-center justify-center py-20">
      <div className="max-w-lg rounded-3xl bg-white p-8 shadow-card">
        <h1 className="editorial-title text-3xl font-semibold">Something slipped out of place</h1>
        <p className="mt-3 text-sm text-ink-soft">{error.message}</p>
        <button
          className="mt-6 rounded-pill bg-primary px-5 py-3 text-sm font-semibold text-white"
          onClick={reset}
        >
          Try again
        </button>
      </div>
    </main>
  );
}
