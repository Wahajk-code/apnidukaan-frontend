import Link from "next/link";

import { APP_ROUTES } from "@/config/routes";

export default function NotFound() {
  return (
    <main className="container-shell flex min-h-screen items-center justify-center py-20">
      <div className="max-w-lg rounded-3xl bg-white p-8 shadow-card">
        <p className="text-sm uppercase tracking-[0.25em] text-ink-soft">404</p>
        <h1 className="editorial-title mt-3 text-3xl font-semibold">That page has wandered off campus</h1>
        <p className="mt-3 text-sm text-ink-soft">
          The route may not exist yet, or the mock flow redirected somewhere unexpected.
        </p>
        <Link className="mt-6 inline-flex rounded-pill bg-primary px-5 py-3 text-sm font-semibold text-white" href={APP_ROUTES.home}>
          Return home
        </Link>
      </div>
    </main>
  );
}
